## ADDED Requirements

### Requirement: 左右两栏布局

AboutSection SHALL 以左右两栏排列：左侧展示个人照片，右侧展示三段式个人简介，两栏在同一水平基线对齐。

#### Scenario: 两栏正常渲染

- **GIVEN** 用户滚动至 About 区域
- **WHEN** AboutSection 完成渲染
- **THEN** 左侧显示照片，右侧显示三段文字，两栏水平排列

#### Scenario: 照片加载失败时降级（异常场景）

- **GIVEN** 个人照片资源无法加载
- **WHEN** 图片请求失败
- **THEN** 左侧显示灰色占位色块，右侧文字内容不受影响，页面不出现破损图片图标

---

### Requirement: 个人照片展示

左侧照片 SHALL 使用圆角矩形裁切（`rounded-2xl`），`object-cover` 保持比例，并启用 `loading="lazy"`。

#### Scenario: 照片正常渲染

- **GIVEN** 照片资源可访问
- **WHEN** AboutSection 渲染
- **THEN** 左侧显示圆角矩形照片，图片等比裁切不变形，支持亮/暗色模式下的边框或阴影样式

#### Scenario: 首屏不触发照片请求（性能边界场景）

- **GIVEN** About 区域在首屏视口之外
- **WHEN** 页面初始渲染
- **THEN** 照片 `<img>` 带有 `loading="lazy"` 属性，不在首屏发起图片请求

---

### Requirement: 三段式个人简介

右侧 SHALL 展示三段独立的文字段落，每段间距清晰，文字颜色使用 CSS 变量跟随主题切换。

#### Scenario: 三段文字正常渲染

- **GIVEN** 用户浏览 About 区域
- **WHEN** AboutSection 渲染
- **THEN** 右侧显示三段文字，段落间有明显间距，文字在亮/暗色模式下颜色正确

#### Scenario: 暗色模式即时响应（边界场景）

- **GIVEN** 用户正在浏览 About 区域
- **WHEN** 用户点击主题切换按钮
- **THEN** 文字颜色即时切换，无需刷新页面

---

### Requirement: 品牌标签展示

AboutSection SHALL 在两栏下方展示品牌标签"赋范空间"，样式为 pill 形态，使用 accent 颜色，与站点 Navbar 品牌名风格一致。

#### Scenario: 品牌标签正常渲染

- **GIVEN** 用户浏览 About 区域
- **WHEN** AboutSection 渲染
- **THEN** 两栏下方显示"赋范空间"标签，字体为 monospace，颜色为 accent 紫色，样式为带边框的 pill

#### Scenario: 暗色模式下标签颜色正确（边界场景）

- **GIVEN** 用户处于暗色模式
- **WHEN** AboutSection 渲染
- **THEN** 品牌标签颜色使用暗色模式下的 accent 变量值，与 Navbar 品牌名颜色一致
