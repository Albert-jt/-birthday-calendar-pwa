#!/bin/bash
# 日历应用部署脚本

echo "🎉 生日日历应用部署脚本"
echo "========================"

# 检查git状态
echo "📊 检查Git状态..."
git status

echo ""
echo "📦 准备部署文件..."
echo "已包含的文件:"
echo "- calendar.html (主应用)"
echo "- calendar-app.js (应用逻辑)"
echo "- styles.css (样式)"
echo "- manifest.json (PWA配置)"
echo "- sw.js (Service Worker)"
echo "- test.html (测试页面)"
echo "- 所有文档文件"

echo ""
echo "🚀 部署步骤:"
echo "1. 访问 https://github.com/new 创建新仓库"
echo "2. 仓库名: birthday-calendar-pwa (或自定义)"
echo "3. 不要初始化README、.gitignore、license"
echo "4. 创建后获取仓库URL: https://github.com/你的用户名/birthday-calendar-pwa.git"
echo ""
echo "5. 在终端执行以下命令:"
echo "   git remote add origin https://github.com/你的用户名/birthday-calendar-pwa.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "6. 在GitHub仓库设置中启用Pages:"
echo "   Settings → Pages → Source: main branch → /(root)"
echo ""
echo "7. 等待部署完成，访问:"
echo "   https://你的用户名.github.io/birthday-calendar-pwa/calendar.html"

echo ""
echo "📝 详细说明见: DEPLOY_TO_GITHUB.md"
echo "✅ 部署完成!"