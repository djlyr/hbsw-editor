import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {BASE_CATEGORY} from '@/utils/element'

registerWidget({
    category: BASE_CATEGORY,
    name: '文本',
    icon: 'icon-text',
    element: Element,
    control: Control,
    eData: {'data-delay': 0, value: '文本', styleObj: {width: 24, height: 12, color: '#000000', angel: 0, fontSize: 12, fontWeight: 'normal', left: 0, top: 0, animationCount: '1'}}
})
