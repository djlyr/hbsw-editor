import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {EFFECT_CATEGORY} from '@/utils/element'

import img from '@/assets/img/heart.png'

registerWidget({
    category: EFFECT_CATEGORY,
    name: '自定义',
    icon: 'icon-custom',
    element: Element,
    control: Control,
    eData: {resize: false, 'data-delay': 0, img, size: 30, styleObj: {width: 375, height: 667, left: 0, top: 0}}
})
