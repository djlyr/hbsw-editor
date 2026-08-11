import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {EFFECT_CATEGORY} from '@/utils/element'

registerWidget({
    category: EFFECT_CATEGORY,
    name: '扫描',
    icon: 'icon-qr',
    element: Element,
    control: Control,
    eData: {resize: false, 'data-delay': 0, styleObj: {width: 375, height: 667, left: 0, top: 0}}
})
