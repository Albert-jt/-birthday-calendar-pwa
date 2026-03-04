# 日历应用部署到GitHub指南

## 当前状态
✅ Git仓库已初始化
✅ 代码已提交
❌ 需要创建GitHub仓库并推送

## 部署步骤

### 步骤1: 创建GitHub仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `birthday-calendar-pwa` (或你喜欢的名称)
   - **Description**: `A PWA calendar app for birthday and event reminders`
   - **Visibility**: Public (推荐) 或 Private
   - **Initialize with README**: ❌ 不要勾选 (我们已经有了README.md)
   - **Add .gitignore**: ❌ 不要添加 (我们已经有了.gitignore)
   - **Choose a license**: 可选，MIT License推荐

3. 点击 "Create repository"

### 步骤2: 获取仓库URL

创建仓库后，你会看到类似这样的URL：
```
https://github.com/你的用户名/birthday-calendar-pwa.git
```

### 步骤3: 推送代码到GitHub

在本地终端执行以下命令：

```bash
# 添加远程仓库 (替换为你的实际URL)
git remote add origin https://github.com/你的用户名/birthday-calendar-pwa.git

# 重命名主分支为main (GitHub默认)
git branch -M main

# 推送代码到GitHub
git push -u origin main
```

### 步骤4: 启用GitHub Pages

1. 进入仓库页面：`https://github.com/你的用户名/birthday-calendar-pwa`
2. 点击 **Settings** → **Pages**
3. 在 **Source** 部分：
   - 选择 **Deploy from a branch**
   - 分支选择 **main**
   - 文件夹选择 **/(root)**
4. 点击 **Save**

### 步骤5: 等待部署完成

GitHub Pages部署需要1-2分钟。部署完成后，你会看到：
```
Your site is published at https://你的用户名.github.io/birthday-calendar-pwa/
```

### 步骤6: 访问日历应用

访问你的日历应用：
```
https://你的用户名.github.io/birthday-calendar-pwa/calendar.html
```

测试页面：
```
https://你的用户名.github.io/birthday-calendar-pwa/test.html
```

## 文件说明

### 已提交的核心文件
- `calendar.html` - 主应用页面
- `calendar-app.js` - 应用逻辑 (752行)
- `styles.css` - 样式文件
- `manifest.json` - PWA配置
- `sw.js` - Service Worker
- `test.html` - 测试页面

### 文档文件
- `README.md` - 项目说明
- `CALENDAR_README.md` - 日历应用详细文档
- `DEPLOYMENT.md` - 部署指南
- `SPEC.md` - 规格说明

## GitHub Pages配置说明

### 自定义域名 (可选)
如果你有自定义域名：
1. 在 **Settings** → **Pages** → **Custom domain**
2. 输入你的域名
3. 按照提示配置DNS

### 启用HTTPS
GitHub Pages自动提供HTTPS证书。确保：
- 使用 `https://` 访问
- 在manifest.json中更新start_url (如果需要)

### PWA在GitHub Pages上的注意事项
1. **Service Worker作用域**: GitHub Pages的Service Worker只能在仓库路径下工作
2. **缓存策略**: 已配置为缓存静态资源
3. **离线支持**: 应用支持离线使用

## 故障排除

### 问题1: 推送代码失败
**错误**: `remote: Permission to user/repo.git denied`
**解决方案**:
```bash
# 使用HTTPS方式 (需要输入GitHub用户名密码)
git remote set-url origin https://github.com/你的用户名/birthday-calendar-pwa.git

# 或使用SSH方式 (需要配置SSH密钥)
git remote set-url origin git@github.com:你的用户名/birthday-calendar-pwa.git
```

### 问题2: GitHub Pages不显示
**检查**:
1. 仓库是否为Public (免费账户只能部署Public仓库)
2. 是否选择了正确的分支和文件夹
3. 等待1-2分钟让部署完成

### 问题3: PWA无法安装
**原因**: GitHub Pages使用HTTPS，但可能需要更新manifest.json
**解决方案**:
更新`manifest.json`中的start_url:
```json
{
  "start_url": "/birthday-calendar-pwa/calendar.html",
  "scope": "/birthday-calendar-pwa/"
}
```

## 自动部署脚本

创建 `deploy.sh` 脚本简化部署：

```bash
#!/bin/bash
# 部署脚本

echo "=== 部署日历应用到GitHub Pages ==="

# 检查git状态
git status

# 添加所有更改
git add .

# 提交更改
read -p "输入提交信息: " commit_message
git commit -m "$commit_message"

# 推送到GitHub
git push origin main

echo "✅ 代码已推送到GitHub"
echo "📦 访问 https://你的用户名.github.io/birthday-calendar-pwa/calendar.html"
```

## 后续维护

### 更新应用
1. 修改代码
2. 提交更改: `git add . && git commit -m "更新说明"`
3. 推送到GitHub: `git push origin main`
4. GitHub Pages会自动重新部署

### 监控部署状态
- 访问仓库的 **Actions** 标签页查看部署状态
- 检查 **Settings** → **Pages** 查看部署日志

### 性能优化
GitHub Pages已经提供：
- 全球CDN加速
- 自动HTTPS
- 缓存优化
- DDoS防护

## 联系支持

如果遇到问题：
1. 检查GitHub Pages文档：https://docs.github.com/pages
2. 查看部署日志：仓库 → Settings → Pages
3. 提供错误信息和截图

---

**部署完成时间**: 2025年3月4日  
**应用状态**: 本地就绪，等待GitHub部署  
**预计访问URL**: `https://你的用户名.github.io/birthday-calendar-pwa/calendar.html`