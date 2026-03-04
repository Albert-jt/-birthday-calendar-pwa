(function() {
    'use strict';

    const STORAGE_KEY = 'birthday_calendar_events';
    const USER_PREF_KEY = 'birthday_calendar_prefs';
    const FIREBASE_CONFIG = {
        apiKey: "YOUR_API_KEY",
        authDomain: "YOUR_PROJECT.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        storageBucket: "YOUR_PROJECT.appspot.com",
        messagingSenderId: "YOUR_SENDER_ID",
        appId: "YOUR_APP_ID"
    };

    class CalendarApp {
        constructor() {
            this.events = [];
            this.selectedDate = new Date();
            this.currentMonth = new Date();
            this.user = null;
            this.db = null;
            this.unsubscribe = null;

            this.init();
        }

        async init() {
            this.loadEvents();
            this.loadPreferences();
            this.setupEventListeners();
            this.setupTabNavigation();
            this.renderCalendar();
            this.setupServiceWorker();
            this.setupNotifications();
            await this.initFirebase();
            this.hideLoading();
        }

        loadEvents() {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                this.events = JSON.parse(data).map(e => ({
                    ...e,
                    dateTime: new Date(e.dateTime)
                }));
            }
        }

        saveEvents() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
            this.renderCalendar();
            this.renderEventList();
            this.renderBirthdayList();
            this.syncToCloud();
        }

        loadPreferences() {
            const prefs = localStorage.getItem(USER_PREF_KEY);
            if (prefs) {
                const { darkMode, notifications } = JSON.parse(prefs);
                if (darkMode) {
                    document.body.setAttribute('data-theme', 'dark');
                    document.getElementById('darkModeToggle').checked = true;
                }
                if (notifications !== undefined) {
                    document.getElementById('notificationToggle').checked = notifications;
                }
            }
        }

        savePreferences() {
            const darkMode = document.body.getAttribute('data-theme') === 'dark';
            const notifications = document.getElementById('notificationToggle').checked;
            localStorage.setItem(USER_PREF_KEY, JSON.stringify({ darkMode, notifications }));
        }

        setupEventListeners() {
            document.getElementById('addEventBtn').addEventListener('click', () => this.openEventModal());
            document.getElementById('closeEventModal').addEventListener('click', () => this.closeEventModal());
            document.getElementById('eventForm').addEventListener('submit', (e) => this.saveEvent(e));
            document.getElementById('deleteEventBtn').addEventListener('click', () => this.deleteEvent());
            document.getElementById('todayBtn').addEventListener('click', () => this.goToToday());
            document.getElementById('darkModeBtn').addEventListener('click', () => this.toggleDarkMode());
            document.getElementById('darkModeToggle').addEventListener('change', () => this.toggleDarkMode());
            document.getElementById('notificationToggle').addEventListener('change', () => this.savePreferences());
            document.getElementById('syncBtn').addEventListener('click', () => this.syncToCloud());
            document.getElementById('loginBtn').addEventListener('click', () => this.login());
            document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
            document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
            document.getElementById('importBtn').addEventListener('click', () => document.getElementById('importFile').click());
            document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));
            document.getElementById('addBirthdayQuick').addEventListener('click', () => this.openEventModal('birthday'));
            document.getElementById('closeDateSheet').addEventListener('click', () => this.closeDateSheet());

            document.querySelectorAll('.type-btn').forEach(btn => {
                btn.addEventListener('click', () => this.selectEventType(btn.dataset.type));
            });

            document.querySelectorAll('.color-btn').forEach(btn => {
                btn.addEventListener('click', () => this.selectColor(btn.dataset.color));
            });

            document.getElementById('eventModal').addEventListener('click', (e) => {
                if (e.target.id === 'eventModal') this.closeEventModal();
            });
        }

        setupTabNavigation() {
            document.querySelectorAll('.tab-item').forEach(tab => {
                tab.addEventListener('click', () => {
                    const viewId = tab.dataset.tab;
                    this.switchTab(viewId);
                });
            });
        }

        switchTab(tabId) {
            document.querySelectorAll('.tab-item').forEach(t => { t.classList.remove('active'); });
            document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

            document.getElementById('calendarGrid').closest('.calendar-container').style.display = tabId === 'calendar' ? 'block' : 'none';
            document.querySelector('.fab-container').style.display = tabId === 'calendar' ? 'block' : 'none';

            document.getElementById('eventsView').classList.toggle('active', tabId === 'events');
            document.getElementById('birthdaysView').classList.toggle('active', tabId === 'birthdays');
            document.getElementById('settingsView').classList.toggle('active', tabId === 'settings');

            if (tabId === 'events') this.renderEventList();
            if (tabId === 'birthdays') this.renderBirthdayList();
        }

        renderCalendar() {
            const grid = document.getElementById('calendarGrid');
            const year = this.currentMonth.getFullYear();
            const month = this.currentMonth.getMonth();

            document.getElementById('currentMonth').textContent = `${year}年${month + 1}月`;

            const firstDay = new Date(year, month, 1);
            const _lastDay = new Date(year, month + 1, 0);
            const startDate = new Date(firstDay);
            startDate.setDate(startDate.getDate() - firstDay.getDay());

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            let html = '';
            for (let i = 0; i < 42; i++) {
                const date = new Date(startDate);
                date.setDate(startDate.getDate() + i);

                const isOtherMonth = date.getMonth() !== month;
                const isToday = date.getTime() === today.getTime();
                const isSelected = date.toDateString() === this.selectedDate.toDateString();

                const dateEvents = this.getEventsForDate(date);
                const hasEvent = dateEvents.length > 0;
                const hasBirthday = dateEvents.some(e => e.category === 'birthday');

                const classes = ['calendar-day'];
                if (isOtherMonth) classes.push('other-month');
                if (isToday) classes.push('today');
                if (isSelected) classes.push('selected');
                if (hasEvent) classes.push('has-event');
                if (hasBirthday) classes.push('has-birthday');

                html += `<div class="${classes.join(' ')}" data-date="${date.toISOString()}">
                    <span class="day-number">${date.getDate()}</span>
                </div>`;
            }

            grid.innerHTML = html;

            grid.querySelectorAll('.calendar-day').forEach(day => {
                day.addEventListener('click', () => {
                    this.selectDate(new Date(day.dataset.date));
                });
            });
        }

        selectDate(date) {
            this.selectedDate = date;
            this.renderCalendar();
            this.showDateDetails(date);
        }

        goToToday() {
            this.currentMonth = new Date();
            this.selectedDate = new Date();
            this.renderCalendar();
        }

        getEventsForDate(date) {
            const dateStr = date.toDateString();
            return this.events.filter(e => {
                const eventDate = new Date(e.dateTime).toDateString();
                if (e.category === 'birthday') {
                    return eventDate.split(' ')[1] === dateStr.split(' ')[1] && 
                           eventDate.split(' ')[2] === dateStr.split(' ')[2];
                }
                return eventDate === dateStr;
            });
        }

        showDateDetails(date) {
            const events = this.getEventsForDate(date);
            const sheet = document.getElementById('dateDetailSheet');
            const title = document.getElementById('selectedDateTitle');
            const container = document.getElementById('dateEvents');

            title.textContent = this.formatDate(date);

            if (events.length === 0) {
                container.innerHTML = `<div class="empty-state">
                    <i class="fas fa-calendar-plus"></i>
                    <p>这一天没有事件</p>
                </div>`;
            } else {
                container.innerHTML = events.map(event => `
                    <div class="date-event-item" data-id="${event.id}">
                        <div class="date-event-dot" style="background: ${event.color}"></div>
                        <div class="date-event-info">
                            <div class="date-event-title">${event.title}</div>
                            <div class="date-event-time">${event.category === 'birthday' ? '生日' : this.formatTime(event.dateTime)}</div>
                        </div>
                    </div>
                `).join('');

                container.querySelectorAll('.date-event-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const event = this.events.find(e => e.id === item.dataset.id);
                        if (event) this.openEventModal(null, event);
                    });
                });
            }

            sheet.classList.add('active');
        }

        closeDateSheet() {
            document.getElementById('dateDetailSheet').classList.remove('active');
        }

        openEventModal(type = 'normal', event = null) {
            const modal = document.getElementById('eventModal');
            const form = document.getElementById('eventForm');
            const title = document.getElementById('eventModalTitle');
            const deleteBtn = document.getElementById('deleteEventBtn');

            form.reset();
            document.querySelectorAll('.type-btn').forEach(b => { b.classList.remove('active'); });
            document.querySelectorAll('.color-btn').forEach(b => { b.classList.remove('active'); });

            if (event) {
                title.textContent = '编辑事件';
                document.getElementById('eventId').value = event.id;
                document.getElementById('eventTitle').value = event.title;
                document.getElementById('eventDescription').value = event.description || '';
                document.getElementById('eventLocation').value = event.location || '';
                document.getElementById('eventReminder').value = event.reminder || '-1';
                
                const eventType = event.category || 'normal';
                document.querySelector(`[data-type="${eventType}"]`).classList.add('active');
                this.selectEventType(eventType);

                if (eventType === 'birthday') {
                    document.getElementById('birthDate').value = this.formatDateForInput(new Date(event.dateTime));
                } else {
                    document.getElementById('eventDate').value = this.formatDateForInput(new Date(event.dateTime));
                    document.getElementById('eventTime').value = this.formatTimeForInput(new Date(event.dateTime));
                }

                document.querySelector(`.color-btn[data-color="${event.color}"]`)?.classList.add('active');
                deleteBtn.style.display = 'block';
            } else {
                title.textContent = '添加事件';
                document.getElementById('eventId').value = '';
                this.selectEventType(type);
                
                document.getElementById('eventDate').value = this.formatDateForInput(this.selectedDate);
                document.querySelector('.color-btn.active')?.classList.add('active') || 
                    document.querySelector('.color-btn[data-color="#2196F3"]').classList.add('active');
                
                deleteBtn.style.display = 'none';
            }

            modal.classList.add('active');
        }

        closeEventModal() {
            document.getElementById('eventModal').classList.remove('active');
        }

        selectEventType(type) {
            document.querySelectorAll('.type-btn').forEach(b => { b.classList.remove('active'); });
            document.querySelector(`[data-type="${type}"]`).classList.add('active');

            document.querySelectorAll('.birthday-field, .normal-field').forEach(f => {
                f.style.display = 'none';
            });

            if (type === 'birthday') {
                document.querySelectorAll('.birthday-field').forEach(f => { f.style.display = 'block'; });
            } else {
                document.querySelectorAll('.normal-field').forEach(f => { f.style.display = 'block'; });
            }
        }

        selectColor(color) {
            document.querySelectorAll('.color-btn').forEach(b => { b.classList.remove('active'); });
            document.querySelector(`.color-btn[data-color="${color}"]`).classList.add('active');
        }

        saveEvent(e) {
            e.preventDefault();

            const id = document.getElementById('eventId').value || this.generateId();
            const title = document.getElementById('eventTitle').value.trim();
            const description = document.getElementById('eventDescription').value.trim();
            const location = document.getElementById('eventLocation').value.trim();
            const reminder = document.getElementById('eventReminder').value;
            const type = document.querySelector('.type-btn.active').dataset.type;
            const color = document.querySelector('.color-btn.active')?.dataset.color || '#2196F3';

            let dateTime;
            if (type === 'birthday') {
                const birthDate = document.getElementById('birthDate').value;
                if (!birthDate) {
                    this.showToast('请选择出生日期');
                    return;
                }
                const currentYear = new Date().getFullYear();
                dateTime = new Date(birthDate);
                dateTime.setFullYear(currentYear);
            } else {
                const date = document.getElementById('eventDate').value;
                const time = document.getElementById('eventTime').value || '09:00';
                if (!date) {
                    this.showToast('请选择日期');
                    return;
                }
                dateTime = new Date(`${date}T${time}`);
            }

            const existingIndex = this.events.findIndex(e => e.id === id);
            const eventData = {
                id,
                title,
                description,
                location,
                dateTime: dateTime.toISOString(),
                category: type,
                color,
                reminder: parseInt(reminder, 10),
                updatedAt: new Date().toISOString()
            };

            if (existingIndex >= 0) {
                eventData.createdAt = this.events[existingIndex].createdAt;
                this.events[existingIndex] = eventData;
            } else {
                eventData.createdAt = new Date().toISOString();
                this.events.push(eventData);
            }

            this.saveEvents();
            this.closeEventModal();
            this.showToast(existingIndex >= 0 ? '事件已更新' : '事件已添加');
            
            if (reminder !== '-1') {
                this.scheduleNotification(eventData);
            }
        }

        deleteEvent() {
            const id = document.getElementById('eventId').value;
            if (!id) return;

            if (confirm('确定要删除这个事件吗？')) {
                this.events = this.events.filter(e => e.id !== id);
                this.saveEvents();
                this.closeEventModal();
                this.showToast('事件已删除');
            }
        }

        renderEventList() {
            const container = document.getElementById('eventList');
            const sortedEvents = [...this.events]
                .filter(e => e.category !== 'birthday')
                .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));

            if (sortedEvents.length === 0) {
                container.innerHTML = `<div class="empty-state">
                    <i class="fas fa-calendar-plus"></i>
                    <p>暂无事件</p>
                </div>`;
                return;
            }

            container.innerHTML = sortedEvents.map(event => `
                <div class="event-card" data-id="${event.id}">
                    <div class="event-card-header">
                        <div class="event-card-title">${event.title}</div>
                        <div class="event-card-time">${this.formatDateTime(event.dateTime)}</div>
                    </div>
                    ${event.description ? `<div class="event-card-desc">${event.description}</div>` : ''}
                </div>
            `).join('');

            container.querySelectorAll('.event-card').forEach(card => {
                card.addEventListener('click', () => {
                    const event = this.events.find(e => e.id === card.dataset.id);
                    if (event) this.openEventModal(null, event);
                });
            });
        }

        renderBirthdayList() {
            const container = document.getElementById('birthdayList');
            const birthdays = this.events.filter(e => e.category === 'birthday');

            const upcomingBirthdays = this.getUpcomingBirthdays();
            let html = '';

            if (upcomingBirthdays.length > 0) {
                const next = upcomingBirthdays[0];
                const nextBirthday = this.getNextBirthday(next.dateTime);
                const daysUntil = this.getDaysUntil(nextBirthday);
                
                html += `<div class="upcoming-birthdays">
                    <h3>下一个生日</h3>
                    <div class="birthday-countdown">
                        ${next.title}
                        ${daysUntil === 0 ? '🎂 今天!' : `<span>还有 ${daysUntil} 天</span>`}
                    </div>
                </div>`;
            }

            if (birthdays.length === 0) {
                html += `<div class="empty-state">
                    <i class="fas fa-birthday-cake"></i>
                    <p>暂无生日</p>
                </div>`;
            } else {
                birthdays.sort((a, b) => {
                    const nextA = this.getNextBirthday(a.dateTime);
                    const nextB = this.getNextBirthday(b.dateTime);
                    return nextA - nextB;
                });

                html += birthdays.map(birthday => {
                    const birthDate = new Date(birthday.dateTime);
                    const age = this.calculateAge(birthDate);
                    const nextBirthday = this.getNextBirthday(birthday.dateTime);
                    const daysUntil = this.getDaysUntil(nextBirthday);
                    const isToday = daysUntil === 0;
                    const initial = birthday.title.charAt(0);

                    return `<div class="birthday-card ${isToday ? 'birthday-today' : ''}" data-id="${birthday.id}">
                        <div class="birthday-avatar">${initial}</div>
                        <div class="birthday-info">
                            <div class="birthday-name">${birthday.title}</div>
                            <div class="birthday-age">${birthDate.getMonth() + 1}月${birthDate.getDate()}日 · ${age}岁</div>
                        </div>
                        <div class="birthday-next">
                            ${isToday ? '🎂 今天!' : `${daysUntil}天后`}
                        </div>
                    </div>`;
                }).join('');
            }

            container.innerHTML = html;

            container.querySelectorAll('.birthday-card').forEach(card => {
                card.addEventListener('click', () => {
                    const event = this.events.find(e => e.id === card.dataset.id);
                    if (event) this.openEventModal(null, event);
                });
            });
        }

        getUpcomingBirthdays() {
            return this.events
                .filter(e => e.category === 'birthday')
                .map(b => ({
                    ...b,
                    nextDate: this.getNextBirthday(b.dateTime)
                }))
                .sort((a, b) => a.nextDate - b.nextDate);
        }

        getNextBirthday(birthDateStr) {
            const birthDate = new Date(birthDateStr);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            const currentYear = today.getFullYear();
            const nextBirthday = new Date(currentYear, birthDate.getMonth(), birthDate.getDate());
            
            if (nextBirthday < today) {
                nextBirthday.setFullYear(currentYear + 1);
            }
            
            return nextBirthday;
        }

        getDaysUntil(date) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const target = new Date(date);
            target.setHours(0, 0, 0, 0);
            return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
        }

        calculateAge(birthDate) {
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return Math.max(0, age);
        }

        toggleDarkMode() {
            const isDark = document.body.getAttribute('data-theme') === 'dark';
            document.body.setAttribute('data-theme', isDark ? '' : 'dark');
            document.getElementById('darkModeToggle').checked = !isDark;
            this.savePreferences();
        }

        formatDate(date) {
            return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
        }

        formatDateTime(dateStr) {
            const date = new Date(dateStr);
            return `${date.getMonth() + 1}月${date.getDate()}日 ${this.formatTime(date)}`;
        }

        formatTime(date) {
            return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        }

        formatDateForInput(date) {
            return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        }

        formatTimeForInput(date) {
            return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        }

        generateId() {
            return `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        }

        showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMessage').textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        showLoading() {
            document.getElementById('loadingOverlay').classList.add('active');
        }

        hideLoading() {
            document.getElementById('loadingOverlay').classList.remove('active');
        }

        async initFirebase() {
            try {
                if (typeof firebase === 'undefined') {
                    console.log('Firebase not loaded, using local storage only');
                    return;
                }

                firebase.initializeApp(FIREBASE_CONFIG);
                this.db = firebase.firestore();
                
                const savedUser = localStorage.getItem('firebase_user');
                if (savedUser) {
                    this.user = JSON.parse(savedUser);
                    this.updateSyncUI();
                }
            } catch (_e) {
                console.log('Firebase init failed:', e);
            }
        }

        async login() {
            if (!this.db) {
                this.showToast('云同步功能暂不可用');
                return;
            }

            try {
                const provider = new firebase.auth.GoogleAuthProvider();
                await firebase.auth().signInWithPopup(provider);
            } catch (_e) {
                try {
                    await firebase.auth().signInAnonymously();
                } catch (e2) {
                    this.showToast(`登录失败: ${e2.message}`);
                }
            }
        }

        async logout() {
            if (!this.db) return;
            try {
                await firebase.auth().signOut();
                this.user = null;
                localStorage.removeItem('firebase_user');
                this.updateSyncUI();
                this.showToast('已退出登录');
            } catch (_e) {
                this.showToast('退出失败');
            }
        }

        updateSyncUI() {
            const loginBtn = document.getElementById('loginBtn');
            const syncStatus = document.getElementById('syncStatus');
            
            if (this.user) {
                loginBtn.style.display = 'none';
                syncStatus.style.display = 'flex';
                document.getElementById('syncStatusText').textContent = '已同步';
            } else {
                loginBtn.style.display = 'block';
                syncStatus.style.display = 'none';
            }
        }

        async syncToCloud() {
            if (!this.db || !firebase.auth().currentUser) return;

            try {
                this.showLoading();
                const userId = firebase.auth().currentUser.uid;
                
                await this.db.collection('users').doc(userId).set({
                    events: this.events,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });

                this.showToast('同步成功');
            } catch (_e) {
                this.showToast(`同步失败: ${e.message}`);
            } finally {
                this.hideLoading();
            }
        }

        async loadFromCloud() {
            if (!this.db || !firebase.auth().currentUser) return;

            try {
                const userId = firebase.auth().currentUser.uid;
                const doc = await this.db.collection('users').doc(userId).get();
                
                if (doc.exists && doc.data().events) {
                    this.events = doc.data().events.map(e => ({
                        ...e,
                        dateTime: new Date(e.dateTime)
                    }));
                    this.saveEvents();
                    this.showToast('数据已同步');
                }
            } catch (_e) {
                console.error('Load from cloud failed:', e);
            }
        }

        setupServiceWorker() {
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('sw.js')
                    .then(_reg => console.log('SW registered'))
                    .catch(err => console.log('SW registration failed:', err));
            }
        }

        setupNotifications() {
            if ('Notification' in window) {
                Notification.requestPermission();
            }
        }

        scheduleNotification(event) {
            if (!('Notification' in window) || Notification.permission !== 'granted') return;
            if (event.reminder < 0) return;

            const eventTime = new Date(event.dateTime).getTime();
            const reminderTime = eventTime - (event.reminder * 60 * 1000);
            const now = Date.now();

            if (reminderTime > now) {
                const _timeout = setTimeout(() => {
                    new Notification(event.title, {
                        body: event.category === 'birthday' 
                            ? `🎂 ${event.title}的生日要到了！`
                            : event.description || '事件提醒',
                        icon: '/icon.png'
                    });
                }, reminderTime - now);
            }
        }

        exportData() {
            const data = JSON.stringify(this.events, null, 2);
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `birthday_calendar_${this.formatDateForInput(new Date())}.json`;
            a.click();
            URL.revokeObjectURL(url);
            this.showToast('数据已导出');
        }

        importData(e) {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    if (Array.isArray(data)) {
                        this.events = data.map(e => ({
                            ...e,
                            dateTime: new Date(e.dateTime)
                        }));
                        this.saveEvents();
                        this.showToast('数据已导入');
                    }
                } catch (_err) {
                    this.showToast('导入失败: 文件格式错误');
                }
            };
            reader.readAsText(file);
            e.target.value = '';
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        window.app = new CalendarApp();
    });
})();
