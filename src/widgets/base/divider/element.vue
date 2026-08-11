<template>
  <div class="w-divider animated animate__animated" :style="formatElementStyle(styleObj)"></div>
</template>

<script>
import element from '@/mixins/element'
import {createElementStyleFormatter} from '@/utils/style'

const formatElementStyle = createElementStyleFormatter({width: 375, height: 1, top: 0, left: 0, zIndex: 1, radius: 0, backgroundColor: '#000000', animationCount: '1'})

export default {
    name: 'w-divider',
    mixins: [element],
    methods: {
        formatElementStyle
    }
}
</script>

<style lang="scss" scoped>
.w-divider {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
}
</style>