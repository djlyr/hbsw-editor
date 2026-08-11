<template>
    <w-setting-group title="基础设置" :name="1">
        <el-form-item v-if="showId" label="元素ID">
            <el-input size="mini" :value="element.uid" disabled></el-input>
        </el-form-item>
        <el-form-item label="元素类型">
            <el-input size="mini" :value="element.type" disabled></el-input>
        </el-form-item>
        <el-form-item v-if="showDelay" label="动画延迟">
            <el-input size="mini" type="number" v-model="element['data-delay']"></el-input>
        </el-form-item>
        <el-form-item v-if="showAnimationCount" label="动画重复">
            <el-radio-group v-model="element.styleObj.animationCount">
                <el-radio label="1">单次</el-radio>
                <el-radio label="infinite">无限循环</el-radio>
            </el-radio-group>
        </el-form-item>
        <slot></slot>
    </w-setting-group>
</template>

<script>
export default {
    name: 'w-base-setting',
    props: {
        element: Object,
        showId: {type: Boolean, default: true},
        showDelay: {type: Boolean, default: true},
        showAnimationCount: {type: Boolean, default: true}
    }
}
</script>
