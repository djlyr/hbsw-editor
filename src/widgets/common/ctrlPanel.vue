<template>
    <div class="panel">
        <el-collapse v-model="collapseIndex" :accordion="false">
            <slot></slot>
        </el-collapse>
    </div>
</template>

<script>
export default {
    name: 'w-ctrl-panel',
    data() {
        return {
            collapseIndex: 1
        }
    }
}
</script>

<style lang="scss" scoped>
@import "../../assets/scss/variables";
</style>
