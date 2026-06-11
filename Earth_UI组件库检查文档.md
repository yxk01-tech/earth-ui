# 元地球 Earth UI 组件库检查文档

检查日期：2026-06-10

## 1. 文件结构

当前组件库整理在单一 Page：

- `product-library`

建议 UI 设计师按以下画板顺序检查：

- `00-overview/cover-封面`
- `01-foundations/color-色彩`
- `02-foundations/typography-字体`
- `03-foundations/spacing-radius-间距圆角`
- `04-assets/icons/60-图标60`
- `05-assets/icons/72-图标72`
- `06-assets/icons/90-图标90`
- `07-assets/icons/120-图标120`
- `08-components/navigation-导航`
- `09-components/actions-按钮操作`
- `10-components/forms-表单控件`
- `11-components/feedback-反馈`
- `12-components/lists-containers-列表容器`
- `13-components/media-媒体`
- `14-patterns/login-登录`
- `15-patterns/map-地图`
- `16-patterns/profile-个人中心`
- `18-examples/customer-service-小元客服`
- `19-examples/folder-文件夹`
- `99-archive/archive-归档`

## 2. 封面

封面画板：

- `00-overview/cover-封面`

封面标题：

- `元地球 Earth UI组件库`

封面副标题：

- `Earth UI component library / 产品设计系统`

## 3. 字体

字体规范：

- 中文字体：`PingFang SC`
- 字号建议：`48 / 42 / 36 / 30`
- 标题：建议使用 `48px` 加粗

说明：如 Figma MCP 环境无法直接加载 `PingFang SC`，封面标题使用 SVG 文本保持视觉呈现；正式交付前建议 UI 设计师在 Figma 本地环境中确认字体可用性。

## 4. 色彩

色彩画板：

- `01-foundations/color-色彩`

检查项：

- 色彩下方已罗列色号。
- 建议 UI 设计师确认色号是否与产品标准色卡一致。
- 若存在临时色或旧色，应移动到 `99-archive/archive-归档` 或补充状态说明。

## 5. 图标

图标已恢复为按尺寸分类的命名方式，不使用 Figma variants，不使用 Component Set。

图标画板：

- `04-assets/icons/60-图标60`
- `05-assets/icons/72-图标72`
- `06-assets/icons/90-图标90`
- `07-assets/icons/120-图标120`

图标命名格式：

```text
icon/category/name/size
icon/category/name/size/state
icon/category/name/size/style
icon/category/name/size/context
```

示例：

```text
icon/action/add/60
icon/action/add/90
icon/action/add/120
icon/form/checkbox/60/on
icon/form/checkbox/60/off
icon/navigation/chevron-right/60/outline
icon/map/point/90/start
```

本轮图标检查结果：

- 图标数量：`92`
- 图标类型：全部为 `Component`
- Component Set 数量：`0`
- 重复命名：`0`
- 图标顶层外框：均为 `60 / 72 / 90 / 120` 整数正方形
- 图标顶层位置与尺寸：无小数点
- 已删除旧的可见属性标注：`Size / State / Style / Context`

## 6. 命名规则

统一使用：

```text
小写英文 + / 分层
```

推荐结构：

```text
category/component/function/size
category/component/function/state
category/component/function/context
```

需要避免：

- 中文组件名直接作为组件主名称
- 空格、下划线、大小写混用
- 同一语义组件重复命名
- 图标尺寸画板内缺少 `60 / 72 / 90 / 120` 尺寸层级

## 7. UI 设计师检查清单

- 搜索 `icon/action/add/60`，确认可找到图标组件。
- 搜索 `icon/action/add/90`，确认尺寸分类清晰。
- 搜索 `icon/navigation`，确认导航类图标集中。
- 检查 Assets 面板中是否仍出现重复图标名称。
- 检查图标是否仍保持视觉不变形。
- 检查 `60 / 72 / 90 / 120` 四个图标画板内图标外框是否为整数尺寸。
- 检查常用页面实例是否仍能正常关联组件。
- 检查 `99-archive/archive-归档` 中是否有需要恢复或删除的旧组件。

## 8. 当前待人工确认项

- 色彩标准是否完全等同产品正式色卡。
- 业务组件是否需要继续按登录、地图、个人中心等业务域细分。
- 图标状态词是否需要进一步统一，例如 `expanded` 是否改为 `open` 或 `active`。
- 旧页面实例是否需要逐页抽查组件引用关系。
