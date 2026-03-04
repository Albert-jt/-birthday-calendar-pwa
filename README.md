# 去水印助手小程序

微信小程序 - 智能去除图片和视频水印

## 功能特性

- 🖼️ 支持图片去水印（ JPG、PNG、WebP）
- 🎬 支持视频去水印（ MP4、AVI、MOV）
- ✏️ 手动编辑：涂抹、模糊工具
- 🤖 AI智能去水印（需配置后端API）
- 💾 一键保存到相册

## 项目结构

```
├── app.js              # 小程序入口
├── app.json            # 小程序配置
├── app.wxss            # 全局样式
├── project.config.json # 项目配置
├── sitemap.json        # 网站地图配置
├── utils/
│   └── util.js         # 工具函数
└── pages/
    ├── index/          # 首页
    │   ├── index.js
    │   ├── index.json
    │   ├── index.wxml
    │   └── index.wxss
    ├── editor/         # 编辑页面
    │   ├── editor.js
    │   ├── editor.json
    │   ├── editor.wxml
    │   └── editor.wxss
    └── result/         # 结果页面
        ├── result.js
        ├── result.json
        ├── result.wxml
        └── result.wxss
```

## 使用说明

### 1. 配置AppID

在 `project.config.json` 中修改 `appid` 为你的微信小程序AppID：

```json
{
  "appid": "YOUR_APPID"
}
```

### 2. 配置AI去水印API

在 `app.js` 中修改 `aiApiBase` 为你的AI去水印API地址：

```javascript
globalData: {
  aiApiBase: 'https://your-api-domain.com/watermark'
}
```

推荐使用的AI去水印方案：
- 百度AI智能去水印API
- 腾讯云AI图像处理
- 阿里云图像去水印
- 自建Python后端（OpenCV/深度学习）

### 3. 开发调试

使用微信开发者工具打开项目目录即可进行开发调试。

### 4. 上架审核

提交审核前请确保：
1. 已完成所有功能测试
2. 已配置隐私政策弹窗（如需获取用户信息）
3. 已设置小程序图标和名称
4. AI去水印功能已接入真实可用的API

## 注意事项

1. **手动去水印**：使用涂抹或模糊工具手动覆盖水印区域
2. **AI去水印**：需要自行搭建或购买AI去水印服务
3. **视频处理**：当前版本视频仅支持基础保存，AI处理需后端支持
4. **版权提醒**：请仅处理您拥有版权或授权的图片和视频
