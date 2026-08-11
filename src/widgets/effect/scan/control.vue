<template>
    <w-ctrl-panel>
        <w-base-setting :element="element" :show-animation-count="false"></w-base-setting>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-scan-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
