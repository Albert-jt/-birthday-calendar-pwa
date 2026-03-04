# 生日日历 - 事件提醒应用

一个完整的PWA（渐进式Web应用）日历，用于管理生日和重要事件，支持离线使用，可安装在安卓手机上。

## 🌟 功能特性

### 核心功能
- 📅 **月视图日历** - 直观的日历界面，支持月份导航
- 🎂 **生日管理** - 添加、编辑、删除生日，自动计算年龄和倒计时
- 📝 **事件管理** - 创建普通事件和生日事件，设置提醒
- 🔔 **提醒系统** - 支持提前1天、1周、1个月提醒
- 🌙 **深色模式** - 自动跟随系统或手动切换

### PWA功能
- 📱 **手机安装** - 可添加到主屏幕，像原生应用一样使用
- 📴 **离线使用** - Service Worker缓存，无网络时仍可查看数据
- 🔄 **自动更新** - 新版本自动检测和更新
- 🚀 **快速加载** - 应用外壳架构，秒开体验

### 数据管理
- 💾 **本地存储** - 使用localStorage保存所有数据
- 📤 **导入/导出** - JSON格式数据备份和恢复
- ☁️ **云同步** - Firebase集成（需配置）
- 🔒 **隐私保护** - 所有数据存储在用户设备上

## 🚀 快速开始

### 本地运行
1. 确保Python已安装
2. 运行服务器：
   ```bash
   python server.py
   ```
3. 访问应用：
   - 电脑：`http://localhost:8080/calendar.html`
   - 手机：`http://10.181.223.223:8080/calendar.html`（需同一Wi-Fi）

### 手机安装
1. 用手机浏览器打开上述URL
2. 等待页面完全加载
3. 点击浏览器菜单中的"添加到主屏幕"或"安装应用"
4. 确认安装，应用图标将出现在手机桌面

## 📁 文件结构

```
calendar.html          # 主页面
calendar-app.js        # 应用逻辑（752行）
styles.css            # 样式文件
manifest.json         # PWA配置
sw.js                 # Service Worker
server.py             # 本地服务器
test.html             # 连接测试页
DEPLOYMENT.md         # 部署指南
SPEC.md              # 详细规格说明
```

## 🔧 技术栈

- **前端**：纯HTML/CSS/JavaScript（无框架依赖）
- **PWA**：Service Worker + Web App Manifest
- **存储**：localStorage + IndexedDB（未来）
- **样式**：CSS Grid + Flexbox + CSS变量
- **图标**：SVG内联图标 + 表情符号

## 🌐 部署选项

### 1. 本地网络（当前）
- 优点：完全控制，数据隐私
- 缺点：需要保持电脑运行

### 2. GitHub Pages（推荐）
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/calendar-app.git
git push -u origin main
```
访问：`https://你的用户名.github.io/calendar-app/calendar.html`

### 3. Vercel/Netlify
- 拖拽上传，自动部署
- 免费HTTPS证书
- 全球CDN加速

## 📱 PWA验证

### ✅ 已通过
- [x] Web App Manifest配置正确
- [x] Service Worker注册成功
- [x] 离线缓存策略生效
- [x] 响应式设计适配所有屏幕
- [x] HTTPS就绪（部署后）

### 🔄 待优化
- [ ] 推送通知（需要HTTPS）
- [ ] 应用商店元数据
- [ ] 后台同步

## 🛠️ 故障排除

### 手机无法访问
1. **检查网络**：确保手机和电脑在同一Wi-Fi
2. **验证IP**：电脑IP应为`10.181.223.223`
3. **测试连接**：访问`http://10.181.223.223:8080/test.html`
4. **防火墙**：确保端口8080未被阻止

### PWA无法安装
1. **浏览器支持**：使用Chrome或Edge
2. **HTTPS要求**：本地开发可豁免，生产环境需要HTTPS
3. **Service Worker**：检查控制台是否有错误

### 数据丢失
1. **定期导出**：使用设置中的"导出数据"功能
2. **浏览器设置**：不要清除网站数据
3. **云备份**：配置Firebase实现跨设备同步

## 🔮 未来规划

### 短期
- [ ] 推送通知实现
- [ ] 农历日期支持
- [ ] 重复事件功能
- [ ] 数据统计图表

### 长期
- [ ] 多用户共享日历
- [ ] 语音输入支持
- [ ] AI智能提醒
- [ ] 跨平台应用（React Native）

## 📄 许可证

MIT License - 可自由使用、修改和分发

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📞 支持

遇到问题请提供：
1. 错误截图
2. 浏览器控制台输出
3. 手机型号和系统版本
4. 网络环境描述

---

**开发完成** ✅ 所有核心功能已实现，PWA配置就绪，可立即使用！