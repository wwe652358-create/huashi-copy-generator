# 画室招生文案生成器 — CLAUDE.md

## 项目概述
纯前端网页应用，帮助画室老板/老师快速生成招生宣传文案（朋友圈、小红书、家长群、海报等）。无后端、无框架、无第三方依赖，打开 `index.html` 即可使用。

## 文件结构
```
画室招生文案生成器/
├── index.html          # 单页 HTML 结构（导航 + 4 页面区域）
├── style.css           # 移动端优先样式（768px / 1024px 断点）
├── app.js              # 全部业务逻辑
├── CLAUDE.md           # 本文件 — 项目指南
├── docs/               # 项目文档
│   ├── requirements.md # 产品需求文档 → 功能列表、页面结构
│   ├── tech-specs.md   # 技术规范 → 架构、模块划分、数据流
│   ├── design-specs.md # 设计规范 → 配色、字体、组件、约束
│   └── implementation.md # 执行步骤 → 进度跟踪、checklist
└── dev-logs/           # 开发日志
    └── YYYY-MM-DD.md   # 每日日志（已完成 + 待办）
```

## 工作指引

### 修改代码前
1. 阅读 `docs/` 中的对应规范文档，确保改动符合产品需求和技术约束
2. 了解 `app.js` 的五个模块：模板引擎 → 存储管理 → 优化引擎 → UI 控制器 → 初始化

### 开发流程
1. 修改代码
2. 在浏览器中打开 `index.html` 验证效果
3. 更新 `dev-logs/当天日期.md` 记录完成事项和待办

### 代码约定
- 纯 ES5 兼容写法（不使用箭头函数、let/const、模板字符串等 ES6+ 语法，除非确认目标浏览器支持）
- CSS 使用自定义属性（`:root` 变量），移动端优先
- 所有文案模板函数集中在 app.js 的"模板引擎"部分
- localStorage key 前缀统一：`studio_` 和 `generation_`

### 设计约束（不可偏离）
- 配色：背景 #FFF8F0 / 主色 #F28C6B / 辅色 #4FA3A5
- 不做蓝色科技风
- 不用大面积渐变
- 不用复杂动画
- 卡片圆角 8px
- 手机端优先

### 常用命令
- 启动：直接在浏览器打开 `index.html`
- 测试手机布局：Chrome DevTools → 切换为移动端模式 → 375px 宽度
- 清除数据：浏览器 DevTools → Application → Local Storage → 删除对应 key
