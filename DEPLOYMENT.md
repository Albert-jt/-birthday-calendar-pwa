# 日历应用部署指南

## 当前状态
✅ 应用开发完成
✅ 本地服务器运行正常
✅ PWA配置就绪
✅ Service Worker已配置

## 访问方式

### 1. 本地网络访问
```
URL: http://10.181.223.223:8080/calendar.html
测试页: http://10.181.223.223:8080/test.html
```

**手机访问步骤：**
1. 确保手机和电脑连接同一Wi-Fi网络
2. 在手机浏览器中输入：`http://10.181.223.223:8080/calendar.html`
3. 等待页面加载完成
4. 在浏览器菜单中选择"添加到主屏幕"或"安装应用"
5. 确认安装，应用图标将出现在手机桌面

### 2. 如果无法访问的解决方案

#### 方案A：检查网络连接
```bash
# 在电脑上检查IP
ipconfig

# 手机和电脑应在同一网段
# 电脑IP: 10.181.223.223
# 手机IP应类似: 10.180.x.x 或 10.181.x.x
```

#### 方案B：使用热点共享
1. 用电脑创建Wi-Fi热点
2. 手机连接该热点
3. 访问电脑的IP地址（通常是`192.168.137.1`）

#### 方案C：端口转发（如果需要通过互联网访问）
需要在路由器设置端口转发：
- 外部端口：8080
- 内部IP：10.181.223.223
- 内部端口：8080

## 替代部署方案

### 1. GitHub Pages（免费）
```bash
# 创建GitHub仓库
git init
git add .
git commit -m "Initial commit: Calendar PWA app"
git branch -M main
git remote add origin https://github.com/你的用户名/calendar-app.git
git push -u origin main

# 在GitHub设置中启用GitHub Pages
# 选择main分支，根目录
```

访问地址：`https://你的用户名.github.io/calendar-app/calendar.html`

### 2. Vercel（免费，自动部署）
1. 安装Vercel CLI：`npm i -g vercel`
2. 部署：`vercel`
3. 或通过网页上传文件到 vercel.com

### 3. Netlify（免费）
1. 拖拽项目文件夹到 netlify.com
2. 自动部署，获得 `your-app.netlify.app` 域名

## PWA验证清单

### ✅ 已完成
- [x] `manifest.json` 配置正确
- [x] Service Worker 注册成功
- [x] 离线缓存策略配置
- [x] 响应式设计适配移动端
- [x] HTTPS支持（部署后自动获得）

### 🔧 可优化
- [ ] 添加PNG格式图标（当前使用SVG）
- [ ] 配置推送通知（需要HTTPS）
- [ ] 添加应用商店元数据

## 故障排除

### 问题1：手机无法访问
**可能原因：**
- 防火墙阻止端口8080
- 手机和电脑不在同一网络
- 路由器阻止本地访问

**解决方案：**
```bash
# 检查防火墙
netsh advfirewall firewall show rule name="Python HTTP Server"

# 临时关闭防火墙（测试用）
netsh advfirewall set allprofiles state off
# 测试后记得重新开启
netsh advfirewall set allprofiles state on
```

### 问题2：PWA无法安装
**可能原因：**
- 未通过HTTPS访问（本地开发除外）
- Service Worker未正确注册
- manifest.json配置错误

**检查方法：**
1. 打开Chrome开发者工具 → Application → Manifest
2. 检查Service Worker状态
3. 验证图标路径

### 问题3：数据同步问题
**解决方案：**
1. 配置Firebase（需要API密钥）
2. 或使用其他云服务
3. 定期导出备份数据

## 生产环境建议

### 安全性
1. 启用HTTPS（部署平台自动提供）
2. 添加内容安全策略（CSP）
3. 验证用户输入

### 性能
1. 压缩静态资源
2. 使用CDN加速
3. 优化图片资源

### 维护
1. 定期备份数据
2. 监控错误日志
3. 更新依赖包

## 紧急联系方式
如果遇到问题，请提供：
1. 错误截图
2. 浏览器控制台输出
3. 网络连接状态
4. 手机型号和浏览器版本