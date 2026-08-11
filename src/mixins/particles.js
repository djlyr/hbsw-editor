import element from './element'
import canvas from './canvas'
import {createElementStyleFormatter} from '@/utils/style'

export const EFFECT_STYLE_DEFAULTS = {width: 375, height: 667, top: 0, left: 0, zIndex: 1}

const FRAME_INTERVAL = 50

/**
 * 粒子特效组件的公共逻辑
 * 组件只需实现 createParticle 生成单个粒子、draw 绘制粒子，
 * 需要不同的运动轨迹时可覆盖 move
 */
export default {
    mixins: [element, canvas],
    props: {
        size: Number
    },
    data() {
        this.width = 0
        this.height = 0
        this.ctx = null
        this.particles = []
        this.timer = null
        return {}
    },
    mounted() {
        this.init()
        this.$watch('size', this.redraw, {immediate: true})
    },
    beforeDestroy() {
        clearInterval(this.timer)
    },
    methods: {
        formatElementStyle: createElementStyleFormatter(EFFECT_STYLE_DEFAULTS),
        redraw() {
            this.startLoop()
        },
        startLoop() {
            clearInterval(this.timer)
            this.create()
            this.timer = setInterval(this.update, FRAME_INTERVAL)
        },
        update() {
            const {ctx, width, height} = this
            ctx.clearRect(0, 0, width, height)
            this.draw()
            this.move()
        },
        create() {
            const {size} = this
            this.particles = []
            for (let i = 0; i < size; i++) {
                this.particles.push(this.createParticle())
            }
        },
        move() {
            const {particles, width, height} = this
            particles.forEach(part => {
                part.x += part.speedX
                part.y += part.speedY

                if (part.y > height || part.x > width) {
                    part.x = Math.random() * width
                    part.y = -20
                }
            })
        }
    }
}
