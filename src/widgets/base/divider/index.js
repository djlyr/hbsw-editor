import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {BASE_CATEGORY} from '@/utils/element'

registerWidget({
    category: BASE_CATEGORY,
    name: '分割线',
    icon: 'icon-split',
    element: Element,
    control: Control,
    eData: {resize: false, 'data-delay': 0, styleObj: {width: 375, height: 1, left: 0, top: 100, radius: 0, backgroundColor: '#000000', animationCount: '1'}}
})
