<template>
    <w-ctrl-panel>
        <w-base-setting :element="element" :show-animation-count="false">
            <el-form-item label="元素密度">
                <el-slider :min="10" :max="80" v-model="element.size"></el-slider>
            </el-form-item>
            <el-form-item label="图片地址">
                <el-input size="mini" v-model="element.img" clearable></el-input>
            </el-form-item>
        </w-base-setting>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-custom-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
