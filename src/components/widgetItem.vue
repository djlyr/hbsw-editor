<template>
    <div class="wrap" :class="{selected: curEle && curEle.uid === widget.uid}" @click="clickHandle(widget)">
        <i class="icon" :class="getIconByType(widget.type)"></i>
        <span class="txt">{{widget.uid}}</span>
        <div class="right">
            <span v-show="!widget.isConfig" @click.stop="copy(widget)" title="复制" class="icon icon-copy"></span>
            <span @click.stop="del(widget)" title="删除" class="icon icon-delete"></span>
        </div>
    </div>
</template>

<script>
import {mapMutations, mapGetters} from 'vuex'
import {getIconByType} from '@/utils/element'

export default {
    name: 'widget-item',
    inheritAttrs: false,
    props: {
        widget: Object
    },
    computed: {
        ...mapGetters({
            curEle: 'getElement'
        })
    },
    methods: {
        ...mapMutations(['setElement', 'updateCacheCtrlData', 'delWidget', 'pushHistory', 'addWidget']),
        getIconByType,
        clickHandle(widget) {
            this.setElement(widget)
            this.updateCacheCtrlData(widget)
        },
        copy(widget) {
            this.pushHistory(`复制组件[${widget.type}]`)
            this.addWidget(widget)
        },
        del(widget) {
            this.pushHistory(`删除组件[${widget.uid}]`)
            this.delWidget(widget)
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