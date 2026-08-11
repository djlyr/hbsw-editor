import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {CONFIG_CATEGORY} from '@/utils/element'

registerWidget({
    category: CONFIG_CATEGORY,
    name: '脚本',
    icon: 'icon-script',
    element: Element,
    control: Control,
    eData: {isConfig: true, configName: 'script', uid: 'c_script', value: `console.log("hello world")`}
})
