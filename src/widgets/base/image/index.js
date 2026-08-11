import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {BASE_CATEGORY} from '@/utils/element'

import img from '@/assets/img/noimg.png'

registerWidget({
    category: BASE_CATEGORY,
    name: '图片',
    icon: 'icon-image',
    element: Element,
    control: Control,
    eData: {'data-delay': 0, img, styleObj: {width: 200, height: 200, radius: 0, angel: 0, left: 0, top: 0, animationCount: '1'}}
})
