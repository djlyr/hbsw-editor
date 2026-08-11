import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {BASE_CATEGORY} from '@/utils/element'

registerWidget({
    category: BASE_CATEGORY,
    name: '矩形',
    icon: 'icon-rect',
    element: Element,
    control: Control,
    eData: {'data-delay': 0, styleObj: {width: 100, height: 100, opacity: 1, radius: 0, left: 0, top: 0, backgroundColor: '#FF0000', borderColor: '#FFFFFF', borderWidth: 0, borderStyle: 'solid', animationCount: '1'}}
})
