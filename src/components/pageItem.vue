<template>
    <div class="wrap" :class="{selected: curPageIndex === index}" @click="setPageIndex(index)">
        <i class="icon icon-black"></i>
        <span class="txt">{{page.name}}</span>
        <div class="right">
            <span @click.stop="copyPage(page)" title="复制" class="icon icon-copy"></span>
            <span @click.stop="delPage(index)" title="删除" class="icon icon-delete"></span>
        </div>
    </div>
</template>

<script>
import {mapMutations, mapGetters} from 'vuex'
import {createDefaultPage} from '@/utils/constant'

export default {
    name: 'page-item',
    inheritAttrs: false,
    props: {
        index: Number,
        page: Object
    },
    computed: {
        ...mapGetters({
            curPageIndex: 'getCurPageIndex'
        })
    },
    methods: {
        ...mapMutations(['setPageIndex', 'delPage', 'addPage', 'pushHistory']),
        copyPage() {
            this.pushHistory('复制新页面')
            this.addPage(createDefaultPage(this.page.style))
        }
    }
}
</script>

<style lang="scss" scoped>
@import "../assets/scss/variables";

.wrap {
    @extend %list-item;
}
</style>