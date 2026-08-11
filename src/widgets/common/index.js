import Vue from 'vue'

import CtrlPanel from './ctrlPanel.vue'
import SettingGroup from './settingGroup.vue'
import BaseSetting from './baseSetting.vue'
import LayoutSetting from './layoutSetting.vue'

// 属性面板的公共片段
;[CtrlPanel, SettingGroup, BaseSetting, LayoutSetting].forEach(component => {
    Vue.component(component.name, component)
})
