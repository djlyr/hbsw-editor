<template>
    <el-collapse-item :title="title" :name="name">
        <el-form size="mini" label-width="80px">
            <slot></slot>
        </el-form>
    </el-collapse-item>
</template>

<script>
export default {
    name: 'w-setting-group',
    props: {
        title: String,
        name: Number
    }
}
</script>
