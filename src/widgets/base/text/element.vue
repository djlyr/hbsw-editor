<template>
  <div class="w-text animated animate__animated" :style="formatElementStyle(styleObj)">{{value}}</div>
</template>

<script>
import element from '@/mixins/element'
import {createElementStyleFormatter} from '@/utils/style'

const formatElementStyle = createElementStyleFormatter({width: 'auto', height: 'auto', top: 0, left: 0, angel: 0, zIndex: 1, radius: 0, fontSize: 16, fontWeight: 'normal', color: '#FFF', backgroundColor: 'transparent', animationCount: '1'})

export default {
    props: {
        value: {
            type: String,
            default: '测试文本'
        }
    },
    name: 'w-text',
    mixins: [element],
    methods: {
        formatElementStyle
    }
}
</script>

<style lang="scss" scoped>
.w-text {
    position: absolute;
    outline: none;
    user-select: none;
    transform-origin: center center;
}
</style>