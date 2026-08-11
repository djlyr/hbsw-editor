<template>
    <w-setting-group title="排版设置" :name="2">
        <template v-if="showSize">
            <el-form-item label="宽度">
                <el-input size="mini" type="number" v-model="element.styleObj.width"></el-input>
            </el-form-item>
            <el-form-item label="高度">
                <el-input size="mini" type="number" v-model="element.styleObj.height"></el-input>
            </el-form-item>
        </template>
        <el-form-item label="上边距">
            <el-input size="mini" type="number" v-model="element.styleObj.top"></el-input>
        </el-form-item>
        <el-form-item label="左边距">
            <el-input size="mini" type="number" v-model="element.styleObj.left"></el-input>
        </el-form-item>
        <el-form-item v-if="showAngel" label="旋转角度">
            <el-slider :min="0" :max="360" v-model="element.styleObj.angel"></el-slider>
        </el-form-item>
        <slot></slot>
    </w-setting-group>
</template>

<script>
export default {
    name: 'w-layout-setting',
    props: {
        element: Object,
        showSize: {type: Boolean, default: true},
        showAngel: {type: Boolean, default: true}
    }
}
</script>
