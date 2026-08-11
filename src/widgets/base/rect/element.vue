<template>
  <div class="w-rect animated animate__animated" :style="formatElementStyle(styleObj)"></div>
</template>

<script>
import element from '@/mixins/element'
import {createElementStyleFormatter} from '@/utils/style'

const formatElementStyle = createElementStyleFormatter({width: 30, height: 30, opacity: 1, top: 0, left: 0, zIndex: 1, radius: 0, backgroundColor: '#FF0000', borderColor: '#FFFFFF', borderWidth: 0, borderStyle: 'solid', animationCount: '1'})

export default {
    name: 'w-rect',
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
.w-rect {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
}
</style>