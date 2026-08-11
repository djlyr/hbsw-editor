<template>
    <w-ctrl-panel>
        <w-base-setting :element="element" :show-id="false" :show-delay="false" :show-animation-count="false">
            <el-form-item label="脚本内容">
                <el-input type="textarea" :rows="8" v-model="element.value"></el-input>
            </el-form-item>
        </w-base-setting>
    </w-ctrl-panel>
</template>

<script>
import control from '@/mixins/control'

export default {
    name: 'w-script-ctrl',
    mixins: [control]
}
</script>

<style lang="scss" scoped>
@import "../../../assets/scss/variables";
</style>
