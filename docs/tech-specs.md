# 技术规范

## 技术栈
- HTML5
- CSS3（CSS 自定义属性、Flexbox、Grid）
- 原生 JavaScript（ES5 兼容写法，无任何第三方依赖）

## 文件结构
```
画室招生文案生成器/
├── index.html      # 单页应用 HTML 结构
├── style.css       # 全部样式（移动端优先）
├── app.js          # 全部业务逻辑
├── docs/           # 项目文档
│   ├── requirements.md   # 产品需求
│   ├── tech-specs.md     # 技术规范（本文件）
│   ├── design-specs.md   # 设计规范
│   └── implementation.md # 执行步骤
└── dev-logs/       # 开发日志
    └── 2026-05-27.md
```

## 架构设计

### 页面模式
单页应用（SPA），通过标签切换显示/隐藏四个页面区域，无路由库。

### 模块划分（app.js）
1. **模板引擎** — 场景词库 + 6 种内容类型 × 3 种风格的模板函数
2. **存储管理** — localStorage 读写（设置 + 历史记录）
3. **文案优化引擎** — 基于正则和规则的前端文本处理
4. **UI 控制器** — Tab 切换、表单处理、生成调度、复制、Toast、弹窗

### 数据持久化
- `studio_settings` — 画室固定信息（JSON 对象）
- `generation_history` — 历史记录数组，最多 10 条，每条含时间戳、场景、课程名、结果摘要和完整结果

### 响应式策略
- 断点：768px
- 手机端（<768px）：单列布局，表单在上结果在下，导航标签横向滚动
- 桌面端（≥768px）：生成页左右两栏（表单 400px + 结果自适应），其他页面最大宽度 720px

### 浏览器兼容
- 目标：现代浏览器（Chrome、Safari、Firefox、Edge 最近 2 个大版本）
- clipboard API 为主，execCommand 降级方案
- 使用 CSS :has() 选择器（Chrome 105+ / Safari 15.4+）
