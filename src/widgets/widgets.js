import Vue from 'vue'

// 预览/截图场景下只需要组件视图，不需要编辑器的属性面板
const context = require.context('./', true, /\/element\.vue$/)

context.keys().forEach(key => {
    const element = context(key).default
    Vue.component(element.name, element)
})
