<template>
    <w-ctrl-panel>
        <w-base-setting :element="element">
            <el-form-item label="图片地址">
                <el-input size="mini" v-model="element.img" clearable></el-input>
            </el-form-item>
        </w-base-setting>
        <w-layout-setting :element="element"></w-layout-setting>
        <w-setting-group title="属性设置" :name="3">
            <el-form-item label="圆角">
                <el-slider :min="0" :max="20" v-model="element.styleObj.radius"></el-slider>
            </el-form-item>
        </w-setting-group>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-image-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
