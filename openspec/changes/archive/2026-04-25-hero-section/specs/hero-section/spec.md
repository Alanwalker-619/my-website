## ADDED Requirements

### Requirement: 全屏 Hero 区域展示

Hero Section SHALL 占满整个视口高度（`100vh`），内容垂直水平居中，包含姓名、职业标签、一句话介绍和 CTA 按钮。

#### Scenario: 首屏正常渲染

- **GIVEN** 用户打开站点首页
- **WHEN** 页面完成初始渲染
- **THEN** Hero Section 高度等于视口高度，文字内容垂直水平居中显示

#### Scenario: 移动端小屏（边界场景）

- **GIVEN** 用户在宽度小于 768px 的设备上访问
- **WHEN** Hero Section 渲染
- **THEN** 文字内容不溢出、不截断，字号自适应缩小，CTA 按钮仍可点击

---

### Requirement: 动态粒子背景

Hero Section SHALL 在背景层渲染动态粒子动画，粒子在 Canvas 上自由漂浮并在距离小于 120px 时互相连线。

#### Scenario: 粒子动画持续运行

- **GIVEN** Hero Section 在视口中可见
- **WHEN** 页面加载完成
- **THEN** Canvas 铺满视口（`position: fixed`），粒子以随机速度持续漂浮，不闪烁

#### Scenario: 离屏时暂停动画（性能边界场景）

- **GIVEN** 用户滚动页面，Hero Section 完全不在视口中
- **WHEN** IntersectionObserver 触发 `isIntersecting: false`
- **THEN** `requestAnimationFrame` 循环暂停，CPU 占用降至 0

#### Scenario: Canvas API 不支持（异常场景）

- **GIVEN** 浏览器不支持 Canvas 2D API（`getContext('2d')` 返回 null）
- **WHEN** ParticleCanvas 组件挂载
- **THEN** 组件静默返回，Hero Section 正常渲染，仅无粒子背景，无 JS 错误

---

### Requirement: 鼠标斥力交互

当鼠标指针距离粒子小于 100px 时，粒子 SHALL 向远离鼠标的方向加速移动。

#### Scenario: 鼠标靠近时粒子回避

- **GIVEN** Hero Section 处于激活状态，粒子动画运行中
- **WHEN** 用户将鼠标移动至距某粒子 100px 以内
- **THEN** 该粒子在当帧开始沿远离鼠标方向加速，视觉上呈回避效果

#### Scenario: 触摸设备无交互（边界场景）

- **GIVEN** 用户使用触摸屏设备（无 `mousemove` 事件）
- **WHEN** 用户触摸屏幕
- **THEN** 粒子保持自由漂浮状态，不报错，不影响页面功能

---

### Requirement: CTA 按钮平滑滚动

Hero Section SHALL 包含一个 CTA 按钮，点击后平滑滚动至页面 `#projects` 区块。

#### Scenario: 正常滚动至 projects

- **GIVEN** 页面中存在 `id="projects"` 的元素
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面以 `smooth` 行为滚动至 `#projects` 元素顶部

#### Scenario: #projects 不存在时无报错（异常场景）

- **GIVEN** 页面中不存在 `id="projects"` 的元素
- **WHEN** 用户点击 CTA 按钮
- **THEN** 不发生任何滚动，不抛出 JS 错误，按钮仍可再次点击
