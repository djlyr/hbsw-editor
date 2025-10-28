## 快速目标（给 AI 协作者）

本文档帮助 AI 快速在本仓库中编写和修改代码。聚焦可执行的发现：项目架构、运行/构建命令、组件/数据约定、以及常见代码模式。

### 一句概览
这是一个基于 Vue 2 的多页面可视化 H5 编辑器（editor / preview / screenshot）。中心状态为 `src/store/index.js` 的 Vuex `metadata`，组件以“widgets”模块化注册（`src/widgets`）。

### 运行与构建（必须遵循）
- 安装依赖：`npm install`（README 说明 node 版本为 22）。
- 本地开发：`npm run serve`（多页面：编辑器入口 `src/editor/main.js`，预览 `src/preview/main.js`，截图 `src/screenshot/main.js`）。
- 生产打包：`npm run build`。
- Lint：`npm run lint`。

关键文件：`package.json`、`vue.config.js`（多页面配置、publicPath、devServer.proxy）

### 项目大图（重要模块与数据流）
- 多页面：见 `vue.config.js` 的 `pages`，生成三套入口（index/preview/screenshot）。
- 全局状态：`src/store/index.js` 保存 `metadata`（页面数组、元素列表）和撤销/重做历史（mutations: pushHistory、setHistoryIndexPlus/Minus）。默认元数据定义在 `src/utils/constant.js` 的 `DEF_METADATA`。
- 启动数据源：运行时从 `window.yee_metadata`（生产优先）或 `localStorage('yee-metadata')`（开发模式）读取初始 `metadata`；因此生成/调试预览时可通过注入 `window.yee_metadata` 传入数据（见 `src/preview/App.vue`）。

### widgets 模型（核心扩展点）
- 目录：`src/widgets` 下有三类子目录：`base/`、`config/`、`effect/`。
- 约定：每个 widget 文件夹通常包含 `element.vue`（渲染）、`control.vue`（属性面板）、可选 `event.vue`（事件控制）和 `index.js`（注册 + 元数据注册）。
- 注册套路：`index.js` 调用 `Vue.component(...)` 并使用 `addBaseElement` / `addConfigElement` / `addEffectElement`（定义在 `src/utils/element.js`）将控件信息加入编辑器侧栏。例如：`src/widgets/base/button/index.js`。
- 重点字段：每个元素注册对象含 `type`（组件名）、`attrCtrl`、`evtCtrl`、`eData.styleObj`、`uid` 生成规则（见 `store.addWidget` 的实现）。

### 网络/后端集成约定
- 请求封装：`src/editor/request.js` 使用 axios，约定后端返回结构为 `{ code, msg, data }`，成功码为 `10000`（否则 reject）。当要修改后端交互时，请遵循这个约定或在调用处做兼容。

### 常见开发模式与注意点
- 全局组件注册：`src/widgets/index.js` 只需要 import 对应的 `index.js` 即可完成注册；新增 widget 时修改此文件。
- 资源预加载：预览页面使用 `preloader` 读取图片清单（`src/preview/App.vue`），生产环境下 `window.yee_metadata` 是首选数据源。
- 构建输出路径：生产下 `publicPath` 为 `/static/yee/`（见 `vue.config.js`），注意部署静态资源时对应调整。

### 编辑器内部约定（便于自动修改）
- 元素类型标识：`element` 的 `type` 字段与组件 `name` 一致（因此自动化修改或重命名组件时同时修改注册处与 `add*Element` 调用）。
- Undo/Redo：`pushHistory` 将 clone 的 metadata 推入 `state.histories`；如果修改 metadata 结构，测试历史回放是否还能正确 clone/恢复。

### 可直接举例的操作（给 AI 的具体指令示例）
- 新增一个简单基础组件：在 `src/widgets/base/<name>/` 下实现 `element.vue`、`control.vue`、`index.js`，在 `index.js` 中调用 `addBaseElement({...})` 并在 `src/widgets/index.js` import 注册。
- 在预览中注入数据：在浏览器控制台设置 `window.yee_metadata = <json>`，刷新 `http://localhost:8080/preview.html` 查看效果（dev 下也会尝试读取 localStorage）。
- 后端改动兼容：修改 `src/editor/request.js` 的解析规则时，保持上游错误返回的 reject 行为以免破坏现有调用。

---
如果你想我把其中某节改成英文、扩展 widget 编写模板，或把示例扩展成可运行的脚手架（生成 `index.js` + 模板文件），告诉我哪些部分需要更详细的示例或补充。
