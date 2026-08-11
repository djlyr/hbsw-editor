import Element from './element.vue'
import Control from './control.vue'
import registerWidget from '../../register'
import {CONFIG_CATEGORY} from '@/utils/element'

registerWidget({
    category: CONFIG_CATEGORY,
    name: '音乐',
    icon: 'icon-music',
    element: Element,
    control: Control,
    eData: {isConfig: true, configName: 'bgm', uid: 'c_bgm', resize: false, music: '', autoplay: true, styleObj: {width: 30, height: 30, left: 330, top: 15, color: '#000000'}}
})
