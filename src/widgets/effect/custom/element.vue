<template>
  <canvas class="w-custom animated animate__animated" ref="wrap" :style="formatElementStyle(styleObj)">
      YOUR BROWSER CANNOT SUPPORT CANVAS
  </canvas>
</template>

<script>
import particles from '@/mixins/particles'
import {random} from '@/utils/math'

export default {
    name: 'w-custom',
    mixins: [particles],
    props: {
        img: String
    },
    data() {
        this.obj = new Image()
        return {}
    },
    mounted() {
        this.$watch('img', this.redraw)
    },
    methods: {
        redraw() {
            const {img, obj} = this
            clearInterval(this.timer)

            obj.src = img
            obj.onload = this.startLoop
        },
        createParticle() {
            const {width, height, obj} = this
            const {naturalWidth, naturalHeight} = obj
            const w = random(10, 30)
            return {
                w,
                h: w * (naturalHeight / naturalWidth),
                x: Math.random() * width,
                y: Math.random() * height,
                speedX: random(-3, 3),
                speedY: random(-3, 3),
                opacity: random(0.3, 1)
            }
        },
        draw() {
            const {particles, ctx, obj} = this
            const {naturalWidth, naturalHeight} = obj

            particles.forEach(part => {
                ctx.beginPath()
                ctx.globalAlpha = part.opacity
                ctx.drawImage(obj, 0, 0, naturalWidth, naturalHeight, part.x, part.y, part.w, part.h)
            })
        },
        move() {
            const {particles, width, height} = this
            particles.forEach(part => {
                part.x -= part.speedX
                part.y -= part.speedY

                if (part.x < -part.w) part.x = width
                if (part.x > width) part.x = -part.w
                if (part.y < -part.h) part.y = height
                if (part.y > height) part.y = 0
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.w-custom {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
    pointer-events: none;
}
</style>
