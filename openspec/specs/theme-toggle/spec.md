## ADDED Requirements

### Requirement: 明暗模式手动切换

系统 SHALL 在页面右上角提供一个固定位置的切换按钮，允许用户在亮色和暗色模式间手动切换。

#### Scenario: 从亮色切换至暗色

- **GIVEN** 当前页面处于亮色模式（`<html>` 无 `.dark` class）
- **WHEN** 用户点击 ThemeToggle 按钮
- **THEN** `<html>` 元素添加 `.dark` class，页面所有 CSS 变量切换为暗色值，按钮图标变为 Sun

#### Scenario: 从暗色切换至亮色

- **GIVEN** 当前页面处于暗色模式（`<html>` 有 `.dark` class）
- **WHEN** 用户点击 ThemeToggle 按钮
- **THEN** `<html>` 元素移除 `.dark` class，页面所有 CSS 变量切换为亮色值，按钮图标变为 Moon

#### Scenario: 按钮始终可见（边界场景）

- **GIVEN** 用户滚动页面至任意位置
- **WHEN** 页面发生滚动
- **THEN** ThemeToggle 按钮保持固定在视口右上角，不随内容滚动

---

### Requirement: 主题偏好持久化

用户的主题选择 SHALL 持久化到 `localStorage`，刷新或重新打开页面后恢复上次选择。

#### Scenario: 刷新页面后恢复暗色

- **GIVEN** 用户已手动切换至暗色模式
- **WHEN** 用户刷新页面
- **THEN** 页面加载后直接呈现暗色模式，不出现亮色闪烁（FOUC）

#### Scenario: localStorage 不可用时降级（异常场景）

- **GIVEN** 浏览器处于隐私模式或 localStorage 被禁用
- **WHEN** 用户点击 ThemeToggle 按钮
- **THEN** 主题在当前会话内正常切换，不抛出 JS 错误，刷新后恢复系统偏好

---

### Requirement: 首次访问跟随系统偏好

系统 SHALL 在无 localStorage 存储值时，读取操作系统/浏览器的暗色偏好作为初始主题。

#### Scenario: 系统为暗色偏好时首次访问

- **GIVEN** 用户首次访问，`localStorage` 中无 `theme` 键
- **GIVEN** 系统暗色模式偏好为 `prefers-color-scheme: dark`
- **WHEN** 页面初始化
- **THEN** 页面以暗色模式渲染，ThemeToggle 显示 Sun 图标

#### Scenario: 手动覆盖后系统偏好不再干预（边界场景）

- **GIVEN** 用户已手动设置为亮色模式（localStorage `theme=light`）
- **GIVEN** 系统偏好为暗色（`prefers-color-scheme: dark`）
- **WHEN** 用户刷新页面
- **THEN** 页面以亮色模式渲染（localStorage 优先），忽略系统偏好
