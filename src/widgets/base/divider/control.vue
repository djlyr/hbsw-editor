<template>
    <w-ctrl-panel>
        <w-base-setting :element="element"></w-base-setting>
        <w-layout-setting :element="element" :show-size="false" :show-angel="false"></w-layout-setting>
        <w-setting-group title="属性设置" :name="3">
            <el-form-item label="背景色">
                <el-color-picker v-model="element.styleObj.backgroundColor" size="mini"></el-color-picker>
            </el-form-item>
        </w-setting-group>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-divider-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
