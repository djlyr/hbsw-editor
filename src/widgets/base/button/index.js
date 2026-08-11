import Element from './element.vue'
import Control from './control.vue'
import Event from './event.vue'
import registerWidget from '../../register'
import {BASE_CATEGORY} from '@/utils/element'

registerWidget({
    category: BASE_CATEGORY,
    name: '按钮',
    icon: 'icon-button',
    element: Element,
    control: Control,
    event: Event,
    eData: {eventObj: {}, 'data-delay': 0, value: '按钮', styleObj: {width: 100, height: 30, backgroundColor: '#FFFFFF', color: '#000000', fontSize: 12, angel: 0, radius: 0, left: 0, top: 0, animationCount: '1'}}
})
