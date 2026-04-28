## ADDED Requirements

### Requirement: 左右两栏布局与 Slogan

ContactSection SHALL 以左右两栏排列：左侧展示品牌 slogan，右侧展示联系表单与社交图标。整个模块滚动进入视口时触发一次淡入上移动效。

#### Scenario: 两栏正常渲染

- **GIVEN** 用户滚动至 Contact 区域
- **WHEN** ContactSection 完成渲染
- **THEN** 左侧显示 slogan 文字，右侧显示表单与社交图标，两栏水平排列

#### Scenario: 滚动进入视口时淡入动效触发（边界场景）

- **GIVEN** ContactSection 初始在视口之外（`opacity-0 translate-y-6`）
- **WHEN** 用户滚动使 ContactSection 进入视口
- **THEN** 模块以 `duration-700` 过渡淡入并上移至正常位置，动效仅触发一次

---

### Requirement: 联系表单

ContactSection SHALL 提供包含姓名、邮箱、留言三个字段的联系表单，通过 Formspree 提交，提交期间禁用按钮并显示 loading 状态。

#### Scenario: 表单正常提交

- **GIVEN** 用户填写了姓名、邮箱和留言
- **WHEN** 用户点击提交按钮
- **THEN** 按钮切换为 loading 态（禁用），表单向 Formspree 发起 POST 请求

#### Scenario: 提交成功显示反馈

- **GIVEN** Formspree 返回成功响应
- **WHEN** 提交完成
- **THEN** 表单区域替换为成功反馈提示（含图标与文字），表单字段不再显示

#### Scenario: 提交失败显示错误（异常场景）

- **GIVEN** Formspree 返回错误响应（网络异常或 4xx）
- **WHEN** 提交失败
- **THEN** 按钮恢复可点击状态，按钮下方显示错误提示文字，表单字段保留供用户重试

#### Scenario: 必填字段未填写时阻止提交（边界场景）

- **GIVEN** 用户未填写姓名、邮箱或留言
- **WHEN** 用户点击提交按钮
- **THEN** HTML5 原生验证阻止提交，对应字段显示验证提示，不发起网络请求

---

### Requirement: 输入框聚焦高亮

表单输入框获得焦点时，底部边框 SHALL 以 accent 颜色高亮，过渡动画不超过 200ms。

#### Scenario: 输入框聚焦时底部边框高亮

- **GIVEN** 表单处于 idle 状态
- **WHEN** 用户点击或 Tab 至某个输入框
- **THEN** 该输入框底部边框颜色在 200ms 内过渡为 accent 紫色，其他输入框不受影响

#### Scenario: 失焦后边框恢复（边界场景）

- **GIVEN** 用户已聚焦某输入框（高亮态）
- **WHEN** 用户点击其他区域或 Tab 至下一字段
- **THEN** 该输入框底部边框恢复默认颜色，过渡平滑

---

### Requirement: 提交按钮 hover 动效

提交按钮 SHALL 在鼠标悬停时呈现视觉反馈动效（背景色或阴影变化），动画持续时间不超过 300ms。

#### Scenario: 按钮悬停时动效触发

- **GIVEN** 表单处于 idle 或 error 状态（按钮可点击）
- **WHEN** 用户将鼠标移入提交按钮
- **THEN** 按钮背景或阴影在 200ms 内过渡，视觉上有明显变化

#### Scenario: 提交中按钮不响应悬停（边界场景）

- **GIVEN** 表单正在提交中（submitting 状态）
- **WHEN** 用户将鼠标移入按钮
- **THEN** 按钮处于禁用态，不触发 hover 动效，不可点击

---

### Requirement: 社交图标展示与弹性动画

ContactSection SHALL 展示 GitHub、Email、LinkedIn、Twitter 四个社交图标，悬停时触发弹性缩放动画。

#### Scenario: 四个图标正常渲染

- **GIVEN** ContactSection 渲染完成
- **WHEN** 用户查看社交图标区域
- **THEN** GitHub、Email、LinkedIn、Twitter 四个图标整齐排列，颜色使用 CSS 变量跟随主题

#### Scenario: 图标悬停弹性缩放

- **GIVEN** 社交图标可见
- **WHEN** 用户将鼠标移入某个图标
- **THEN** 该图标放大至约 110%，移出后恢复原始大小，动画流畅不跳变

#### Scenario: 社交链接在新标签页安全打开（安全边界场景）

- **GIVEN** 用户点击某个社交图标
- **WHEN** 点击事件触发
- **THEN** 浏览器在新标签页打开对应链接，`<a>` 元素包含 `target="_blank" rel="noopener noreferrer"`
