import {DRAW_RECT_WIDTH, DRAW_RECT_HEIGHT} from '@/utils/constant'

export default {
    data() {
        return {
            xRatio: window.innerWidth / DRAW_RECT_WIDTH,
            yRatio: window.innerHeight / DRAW_RECT_HEIGHT
        }
    }
}
