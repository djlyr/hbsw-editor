<template>
  <div class="w-image animated animate__animated" :style="formatElementStyle(styleObj, {backgroundImage: `url(${img})`})"></div>
</template>

<script>
import element from '@/mixins/element'
import {createElementStyleFormatter} from '@/utils/style'

const formatElementStyle = createElementStyleFormatter({width: 'auto', height: 'auto', top: 0, left: 0, angel: 0, zIndex: 1, radius: 0, color: '#FFF', animationCount: '1'})

export default {
    props: {
        img: {
            type: String
        }
    },
    name: 'w-image',
    mixins: [element],
    methods: {
        formatElementStyle
    }
}
</script>

<style lang="scss" scoped>
.w-image {
    position: absolute;
    display: block;
    outline: none;
    user-select: none;
    background-size: 100% 100%;
    transform-origin: center center;
}
</style>