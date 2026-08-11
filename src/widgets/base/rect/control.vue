<template>
    <w-ctrl-panel>
        <w-base-setting :element="element"></w-base-setting>
        <w-layout-setting :element="element" :show-angel="false"></w-layout-setting>
        <w-setting-group title="属性设置" :name="3">
            <el-form-item label="背景颜色">
                <el-color-picker v-model="element.styleObj.backgroundColor" size="mini"></el-color-picker>
            </el-form-item>
            <el-form-item label="边框颜色">
                <el-color-picker v-model="element.styleObj.borderColor" size="mini"></el-color-picker>
            </el-form-item>
            <el-form-item label="圆角">
                <el-slider :min="0" :max="20" v-model="element.styleObj.radius"></el-slider>
            </el-form-item>
            <el-form-item label="透明度">
                <el-slider :min="0" :max="1" :step="0.1" v-model="element.styleObj.opacity"></el-slider>
            </el-form-item>
            <el-form-item label="边框大小">
                <el-slider :min="0" :max="20" v-model="element.styleObj.borderWidth"></el-slider>
            </el-form-item>
            <el-form-item label="边框样式">
                <el-radio-group v-model="element.styleObj.borderStyle">
                    <el-radio label="solid">实线</el-radio>
                    <el-radio label="dashed">虚线</el-radio>
                </el-radio-group>
            </el-form-item>
        </w-setting-group>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-rect-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
