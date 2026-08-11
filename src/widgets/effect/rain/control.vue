<template>
    <w-ctrl-panel>
        <w-base-setting :element="element" :show-animation-count="false">
            <el-form-item label="雨水密度">
                <el-slider :min="100" :max="1000" v-model="element.size"></el-slider>
            </el-form-item>
        </w-base-setting>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-rain-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
