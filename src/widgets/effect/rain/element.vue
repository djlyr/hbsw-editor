<template>
  <canvas class="w-rain animated animate__animated" ref="wrap" :style="formatElementStyle(styleObj)">
      YOUR BROWSER CANNOT SUPPORT CANVAS
  </canvas>
</template>

<script>
import particles from '@/mixins/particles'
import {random} from '@/utils/math'

export default {
    name: 'w-rain',
    mixins: [particles],
    methods: {
        createParticle() {
            const {width, height} = this
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                opacity: Math.random(),
                speedX: random(-4, 4),
                speedY: random(10, 20),
                len: Math.random(),
            }
        },
        draw() {
            const {particles, ctx} = this
            particles.forEach(part => {
                ctx.beginPath()
                ctx.moveTo(part.x, part.y)
                ctx.lineTo(part.x + part.len * part.speedX, part.y + part.len * part.speedY)
                ctx.strokeStyle = `rgba(255, 255, 255, ${part.opacity})`
                ctx.stroke()
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.w-rain {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
    pointer-events: none;
}
</style>
