<template>
  <div class="panel">
      <page-item v-for="(page, index) in pageData" :key="index" :index="index" :page="page"></page-item>
      <el-row type="flex" style="margin-top: 1rem;" justify="center">
          <el-button @click="addNewPage" size="mini">添加新页面</el-button>
      </el-row>
  </div>
</template>

<script>
import {mapGetters, mapMutations} from 'vuex'
import PageItem from '@/components/pageItem'
import {createDefaultPage} from '@/utils/constant'

export default {
    name: 'tab-element-manage',
    components: {PageItem},
    computed: {
        ...mapGetters({
            pageData: 'getPageData'
        })
    },
    methods: {
        ...mapMutations(['addPage', 'pushHistory']),
        addNewPage() {
            this.pushHistory('新增空白页面')
            this.addPage(createDefaultPage())
        }
    }
}
</script>

<style>

</style>