<template>
    <div class="app">
        <yee-stage :meta-data="metaData" :x-ratio="xRatio" :y-ratio="yRatio"></yee-stage>
    </div>
</template>

<script>
import YeeStage from '@/modules/stage'
import viewport from '@/mixins/viewport'
import {loadMetaData} from '@/utils/metadata'

export default {
    components: {YeeStage},
    mixins: [viewport],
    data() {
        return {
            metaData: loadMetaData()
        }
    }
}
</script>

<style lang="scss">
@import '../assets/scss/common';
.app {
    flex: 1;
}
</style>
