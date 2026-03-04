# 🎂 生日日历 - PWA事件提醒应用

一个完整的渐进式Web应用（PWA），用于管理生日和重要事件，支持离线使用，可安装在安卓/苹果手机上。

![PWA Calendar App](https://img.shields.io/badge/PWA-Ready-blue)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-success)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 在线体验

访问部署版本：  
🔗 **[https://你的用户名.github.io/birthday-calendar-pwa/calendar.html](https://你的用户名.github.io/birthday-calendar-pwa/calendar.html)**

测试页面：  
🔗 [https://你的用户名.github.io/birthday-calendar-pwa/test.html](https://你的用户名.github.io/birthday-calendar-pwa/test.html)

## 📱 功能特性

### 核心功能
- 📅 **完整日历** - 月视图、日期选择、月份导航
- 🎂 **生日管理** - 添加/编辑/删除、年龄计算、倒计时
- 📝 **事件管理** - 普通事件、生日事件、分类标签
- 🔔 **提醒系统** - 提前1天/1周/1个月提醒
- 🌙 **深色模式** - 自动跟随系统或手动切换
- 💾 **数据备份** - JSON导入/导出，防止数据丢失

### PWA特性
- 📱 **手机安装** - 可添加到主屏幕，像原生应用
- 📴 **离线使用** - Service Worker缓存，无网可用
- 🔄 **自动更新** - 新版本自动检测和更新
- 🚀 **快速加载** - 应用外壳架构，秒开体验
- 🔒 **安全访问** - HTTPS支持

### 用户体验
- 📱 **响应式设计** - 适配手机、平板、桌面
- 🎨 **美观界面** - 现代化设计，平滑动画
- 🔍 **搜索功能** - 按名称、日期、类型搜索事件
- 📊 **统计视图** - 事件数量、生日分布统计
- ⚙️ **设置面板** - 主题、通知、数据管理

## 🚀 快速部署

### 部署到GitHub Pages（免费）

1. **创建GitHub仓库**
   ```bash
   # 访问 https://github.com/new
   # 仓库名: birthday-calendar-pwa
   # 不要初始化README、.gitignore、license
   ```

2. **推送代码到GitHub**
   ```bash
   git remote add origin https://github.com/你的用户名/birthday-calendar-pwa.git
   git branch -M main
   git push -u origin main
   ```

3. **启用GitHub Pages**
   - 进入仓库 **Settings** → **Pages**
   - **Source**: 选择 **main** branch
   - **Folder**: 选择 **/(root)**
   - 点击 **Save**

4. **访问你的应用**
   ```
   https://你的用户名.github.io/birthday-calendar-pwa/calendar.html
   ```

### 本地运行
```bash
# 使用Python启动本地服务器
python -m http.server 8080

# 访问 http://localhost:8080/calendar.html
# 或使用增强服务器
python server.py
```

## 📁 项目结构

```
birthday-calendar-pwa/
├── calendar.html          # 主应用页面
├── calendar-app.js        # 应用逻辑 (752行)
├── styles.css            # 响应式样式
├── manifest.json         # PWA配置
├── sw.js                 # Service Worker
├── test.html             # 连接测试页
├── DEPLOY_TO_GITHUB.md   # 详细部署指南
├── DEPLOYMENT.md         # 多平台部署方案
├── CALENDAR_README.md    # 完整使用文档
├── SPEC.md              # 详细规格说明
└── deploy.sh            # 自动化部署脚本
```

## 🛠️ 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **PWA**: Service Worker + Web App Manifest
- **存储**: localStorage + JSON序列化
- **样式**: CSS Grid + Flexbox + CSS变量
- **构建**: 无需构建，直接部署
- **部署**: GitHub Pages (自动HTTPS)

## 📱 手机安装指南

### Android/Chrome
1. 用Chrome浏览器打开应用
2. 点击右上角菜单 (⋮)
3. 选择"添加到主屏幕"或"安装应用"
4. 确认安装，应用图标将出现在桌面

### iOS/Safari
1. 用Safari浏览器打开应用
2. 点击分享按钮 (□↑)
3. 滑动找到"添加到主屏幕"
4. 点击添加，应用图标将出现在桌面

## 🔧 开发与定制

### 修改样式
编辑 `styles.css` 文件：
```css
:root {
  --primary-color: #2196F3;  /* 修改主色调 */
  --secondary-color: #FF9800; /* 修改次要色调 */
  --font-family: 'Arial', sans-serif; /* 修改字体 */
}
```

### 添加新功能
编辑 `calendar-app.js` 文件：
```javascript
// 添加新的事件类型
const eventTypes = {
  BIRTHDAY: '生日',
  EVENT: '事件',
  MEETING: '会议',  // 新增类型
  HOLIDAY: '假期'   // 新增类型
};
```

### 配置Firebase同步（可选）
1. 创建Firebase项目
2. 启用Firestore数据库
3. 更新 `calendar-app.js` 中的Firebase配置
4. 启用云同步功能

## 📄 文档

- **[CALENDAR_README.md](CALENDAR_README.md)** - 完整功能说明和使用指南
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - 多平台部署方案（Vercel、Netlify等）
- **[DEPLOY_TO_GITHUB.md](DEPLOY_TO_GITHUB.md)** - GitHub Pages详细部署指南
- **[SPEC.md](SPEC.md)** - 应用规格和技术细节

## 🤝 贡献

欢迎提交Issue和Pull Request！

### 开发流程
1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/新功能`)
3. 提交更改 (`git commit -m '添加新功能'`)
4. 推送到分支 (`git push origin feature/新功能`)
5. 创建Pull Request

### 代码规范
- 使用有意义的变量名
- 添加必要的注释
- 保持代码简洁
- 测试所有更改

## 📞 支持与反馈

遇到问题？请提供：
1. 错误截图
2. 浏览器控制台输出
3. 手机型号和系统版本
4. 网络环境描述

## 📊 性能指标

- **首次加载**: < 3秒 (缓存后 < 1秒)
- **PWA安装大小**: < 5MB
- **离线支持**: 完整功能可用
- **兼容性**: Chrome, Edge, Firefox, Safari
- **设备支持**: 手机、平板、桌面

## 🔮 路线图

### 计划中的功能
- [ ] 推送通知实现
- [ ] 农历日期支持
- [ ] 重复事件功能
- [ ] 数据统计图表
- [ ] 多语言支持
- [ ] 主题商店

### 已完成的功能
- [x] 完整日历功能
- [x] PWA支持
- [x] 离线功能
- [x] 深色模式
- [x] 数据导入/导出
- [x] GitHub Pages部署

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

感谢所有贡献者和用户的支持！

---

**最后更新**: 2025年3月4日  
**版本**: v1.0.0  
**状态**: ✅ 生产就绪