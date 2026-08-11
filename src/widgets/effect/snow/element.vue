<template>
  <canvas class="w-snow animated animate__animated" ref="wrap" :style="formatElementStyle(styleObj)">
      YOUR BROWSER CANNOT SUPPORT CANVAS
  </canvas>
</template>

<script>
import particles from '@/mixins/particles'
import {random} from '@/utils/math'

export default {
    name: 'w-snow',
    mixins: [particles],
    methods: {
        createParticle() {
            const {width, height} = this
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                opacity: Math.random() + 0.2,
                speedX: random(-6, 6),
                speedY: random(2, 8),
                radius: random(0.2, 2.8),
            }
        },
        draw() {
            const {particles, ctx} = this
            particles.forEach(part => {
                ctx.beginPath()
                ctx.arc(part.x, part.y, part.radius, 0, Math.PI*2, false)
                ctx.fillStyle = `rgba(255, 255, 255, ${part.opacity})`
                ctx.fill()
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.w-snow {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
    pointer-events: none;
}
</style>
