<template>
    <w-ctrl-panel>
        <w-base-setting :element="element" :show-id="false" :show-delay="false" :show-animation-count="false">
            <el-form-item label="音乐地址">
                <el-input size="mini" v-model="element.music" clearable></el-input>
            </el-form-item>
        </w-base-setting>
        <w-layout-setting :element="element" :show-size="false" :show-angel="false"></w-layout-setting>
        <w-setting-group title="属性设置" :name="3">
            <el-form-item label="图标颜色">
                <el-color-picker v-model="element.styleObj.color" size="mini"></el-color-picker>
            </el-form-item>
            <el-form-item label="自动播放">
                <el-radio-group v-model="element.autoplay">
                    <el-radio :label="true">是</el-radio>
                    <el-radio :label="false">否</el-radio>
                </el-radio-group>
            </el-form-item>
        </w-setting-group>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-music-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
