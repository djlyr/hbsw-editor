<template>
    <main class="stage">
        <component v-if="metaData.bgm" :xRatio="xRatio" :yRatio="yRatio" :is="metaData.bgm.type" v-bind="metaData.bgm"/>
        <component v-if="metaData.script" :is="metaData.script.type" v-bind="metaData.script"/>
        <div ref="wrap" class="wrap" :style="wrapStyle">
            <section v-for="(page, index) in metaData.pages" :key="index" class="page" :style="formatPageStyle(page.style)">
                <component v-for="item in page.elements" :xRatio="xRatio" :yRatio="yRatio" :key="item.uid" :is="item.type" v-bind="item"/>
            </section>
        </div>
    </main>
</template>

<script>
import FullPage from '@/assets/js/fullpage'
import {formatPageStyle} from '@/utils/style'

export default {
    name: 'yee-stage',
    props: {
        metaData: {
            type: Object,
            required: true
        },
        xRatio: {
            type: Number,
            default: 1
        },
        yRatio: {
            type: Number,
            default: 1
        },
        wrapStyle: Object,
        fullPage: Boolean
    },
    mounted() {
        if (!this.fullPage) return
        new FullPage(this.$refs.wrap, {
            animationEnd() {}
        })
    },
    methods: {
        formatPageStyle
    }
}
</script>

<style lang="scss" scoped>
.stage, .wrap, .page {
    position: relative;
    height: 100%;
}
.page {
    flex-shrink: 0;
}
</style>
