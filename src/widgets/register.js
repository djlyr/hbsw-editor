import Vue from 'vue'
import {addElement} from '@/utils/element'

/**
 * 注册一个组件：全局注册其视图/属性面板/事件面板，并加入对应分类的组件库
 * eData 只需描述组件自身的默认数据，type/attrCtrl/evtCtrl 由此处补全
 */
export default function registerWidget({category, name, icon, element, control, event, eData = {}}) {
    Vue.component(element.name, element)
    Vue.component(control.name, control)
    if (event) Vue.component(event.name, event)

    addElement(category, {
        type: element.name,
        name,
        icon,
        eData: Object.assign(
            {type: element.name, attrCtrl: control.name},
            event ? {evtCtrl: event.name} : null,
            eData
        )
    })
}
