<template>
    <w-ctrl-panel>
        <w-base-setting :element="element"></w-base-setting>
        <w-layout-setting :element="element"></w-layout-setting>
        <w-setting-group title="属性设置" :name="3">
            <el-form-item label="背景色">
                <el-color-picker v-model="element.styleObj.backgroundColor" size="mini"></el-color-picker>
            </el-form-item>
            <el-form-item label="文本颜色">
                <el-color-picker v-model="element.styleObj.color" size="mini"></el-color-picker>
            </el-form-item>
            <el-form-item label="圆角">
                <el-slider :min="0" :max="20" v-model="element.styleObj.radius"></el-slider>
            </el-form-item>
            <el-form-item label="文本内容">
                <el-input size="mini" v-model="element.value" clearable></el-input>
            </el-form-item>
            <el-form-item label="文本大小">
                <el-input size="mini" type="number" v-model="element.styleObj.fontSize"></el-input>
            </el-form-item>
            <el-form-item label="文本字重">
                <el-radio-group v-model="element.styleObj.fontWeight">
                    <el-radio label="lighter">细体</el-radio>
                    <el-radio label="normal">默认</el-radio>
                    <el-radio label="bolder">粗体</el-radio>
                </el-radio-group>
            </el-form-item>
        </w-setting-group>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-button-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
