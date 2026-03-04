# 生日与日程提醒日历应用 - 规格文档

## 1. 项目概述

**项目名称**: BirthdayReminder  
**项目类型**: 跨平台移动应用 (Flutter)  
**核心功能**: 日历展示、生日提醒、重要事项管理与云端同步  
**目标用户**: 需要管理个人日程和记住家人生日/朋友生日的用户

## 2. 技术架构

### 前端
- **框架**: Flutter 3.x
- **状态管理**: Provider + ChangeNotifier
- **本地存储**: SharedPreferences (缓存) + SQLite (离线数据)
- **日历组件**: table_calendar (Pub)
- **推送通知**: flutter_local_notifications

### 后端 (云端同步)
- **服务**: Firebase Firestore (免费层足够)
- **认证**: Firebase Auth (匿名/邮箱登录)
- **实时同步**: Firestore 快照监听

### 架构模式
- Clean Architecture (3层分离)
  - **Presentation Layer**: UI + Provider
  - **Domain Layer**: Entities + Use Cases
  - **Data Layer**: Repositories + Data Sources

## 3. 功能列表

### 3.1 日历核心
- [x] 月/周/日视图切换
- [x] 标记有事件的日期
- [x] 点击日期查看当天事件
- [x] 左右滑动切换月份

### 3.2 事件管理
- [x] 创建重要事项事件 (标题、时间、地点、描述)
- [x] 编辑/删除事件
- [x] 事件分类 (普通事件、生日)
- [x] 事件颜色标记

### 3.3 生日管理
- [x] 快速添加生日 (姓名 + 出生日期)
- [x] 自动计算下次生日天数
- [x] 显示年龄 (已过的生日次数)
- [x] 生日当天特殊标识

### 3.4 提醒功能
- [x] 事件提前提醒 (1小时/1天/3天/1周)
- [x] 生日固定提醒 (当天早上9:00)
- [x] 本地推送通知

### 3.5 云端同步
- [x] 匿名登录 (无需注册)
- [x] 数据自动同步到云端
- [x] 多设备登录同一账号自动同步
- [x] 离线支持 (本地缓存 + 联网同步)

### 3.6 用户体验
- [x] 简洁直观的 UI 设计
- [x] 事件列表快速浏览
- [x] 搜索事件功能
- [x] 暗黑模式支持

## 4. UI/UX 设计方向

### 视觉风格
- Material Design 3
- 圆角卡片 + 柔和阴影
- 渐变色点缀 (生日相关)

### 配色方案
- **主色**: 蓝色 (#2196F3) - 稳重可靠
- **次色**: 紫色 (#9C27B0) - 生日元素
- **强调色**: 橙色 (#FF9800) - 重要提醒
- **背景**: 浅灰 (#F5F5F5) / 深灰 (#121212) 暗黑模式

### 布局结构
- 底部导航栏 (3个Tab):
  1. **日历** - 主日历视图
  2. **事件** - 事件列表
  3. **我的** - 设置与同步状态
- 事件详情: 全屏模态页
- 添加事件: 底部弹窗表单

### 关键界面
1. **日历首页**: 大日历视图 + 当日事件卡片
2. **事件列表**: 按日期分组 + 分类筛选
3. **事件详情**: 完整信息 + 编辑/删除
4. **添加事件**: 表单 (类型选择引导)

## 5. 数据模型

### Event (事件)
```
{
  id: String (UUID)
  title: String
  description: String?
  dateTime: DateTime
  location: String?
  category: EventCategory (normal/birthday/anniversary)
  color: int (Color value)
  reminder: ReminderConfig
  isAllDay: bool
  createdAt: DateTime
  updatedAt: DateTime
}
```

### ReminderConfig (提醒配置)
```
{
  enabled: bool
  advanceMinutes: int (0=准时, 60=1小时, 1440=1天, etc.)
}
```

## 6. 验收标准

- [ ] 应用可正常安装到 Android/iOS 设备
- [ ] 日历视图正常显示，可切换月份
- [ ] 可创建、编辑、删除事件
- [ ] 可创建、编辑、删除生日
- [ ] 事件/生日在指定时间发送本地通知
- [ ] 登录后可同步数据到云端
- [ ] 离线时数据正常显示，联网后自动同步
- [ ] UI 符合 Material Design 3 规范
- [ ] 支持暗黑模式
