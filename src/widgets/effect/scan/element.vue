<template>
  <div class="w-scan animated animate__animated" :style="formatElementStyle(styleObj)">
      <div class="glow"></div>
  </div>
</template>

<script>
import element from '@/mixins/element'
import {EFFECT_STYLE_DEFAULTS} from '@/mixins/particles'
import {createElementStyleFormatter} from '@/utils/style'

const formatElementStyle = createElementStyleFormatter(EFFECT_STYLE_DEFAULTS)

export default {
    name: 'w-scan',
    props: {
        glow: Boolean
    },
    mixins: [element],
    methods: {
        formatElementStyle
    }
}
</script>

<style lang="scss" scoped>
@keyframes glow {
    from {
        top: 100%;
    }
    to {
        top: 0%;
    }
}
.w-scan {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
    pointer-events: none;
    .glow {
        position: relative;
        pointer-events: none;
        height: 5%;
        background-image: linear-gradient(to top, transparent 0%, rgba(255, 255, 255, .3) 100%);
        animation: glow 3s infinite linear;
    }
}
</style>