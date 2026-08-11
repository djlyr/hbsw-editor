<template>
    <div class="panel">
        <yee-stage :meta-data="metaData" :wrap-style="wrapStyle" :full-page="true"></yee-stage>
    </div>
</template>

<script>
import {mapGetters} from 'vuex'
import YeeStage from '@/modules/stage'
import {DRAW_RECT_WIDTH, DRAW_RECT_HEIGHT} from '@/utils/constant'

export default {
    name: 'view-panel',
    components: {YeeStage},
    data() {
        this.wrapStyle = {width: `${DRAW_RECT_WIDTH}px`, height: `${DRAW_RECT_HEIGHT}px`}
        return {}
    },
    computed: {
        ...mapGetters({
            metaData: 'getMetaData'
        })
    }
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";

.panel {
    overflow: hidden;
    background-color: #FFF;
}
</style>
