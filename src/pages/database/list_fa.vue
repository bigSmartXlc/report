<template>
  <div class="seabackground">
    <div class="search">
      <el-form :inline="true" :model="form" style="    display: flex;justify-content: space-between;flex-wrap: wrap;align-items: baseline;height: 32px;">
        <el-form-item>
          <el-input v-model="form.sequence" class="form-label" style="margin-right: 9px;">
            <template #prepend><div>序列编号</div></template>
          </el-input>
          <el-input v-model="form.species" class="form-label" style="margin-right:10px;">
            <template #prepend><div>物种名</div></template>
          </el-input>
          <el-input v-model="form.gene" class="form-label" style="margin-right:10px;">
            <template #prepend><div>基因名</div></template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm()" class="reset-btn">清空条件</el-button>
          <el-button type="primary" @click="searchResult(1)" class="submit-btn" v-loading.fullscreen.lock="fullscreenLoading">提交数据</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="search-result">
      <div class="search-title">数据库搜索结果</div>
      <div style="margin-bottom: 20px;">长江水产品分子指纹标签数据库汇集全球30余万条鱼类DNA条形码序列（COI,12S,CYTB等）涵盖2万多种鱼类，重点收录长江流域特色鱼类分子指纹标签序列，并搭载了分子比对功能，用于水产品种类的鉴定。</div>
      <div v-if="total>0">
        <el-table
          :data="result"
          style="width: 100%"
          class="searh-table"
        >
          <el-table-column key="sequence" prop="sequence" label="序列编号" sortable></el-table-column>
          <el-table-column key="species" prop="species" label="物种名" sortable></el-table-column>
          <el-table-column key="gene" prop="gene" label="基因名" sortable></el-table-column>
          <el-table-column label="其他" prop="other" key="other" sortable></el-table-column>
          <el-table-column label="序列">
            <template #default="scope">
              <el-link type="primary" @click="openDialog(scope.row.sequence,scope.row.id)" class="readmore" :underline="false">点击查看</el-link>
            </template>
          </el-table-column>
        </el-table>
        <div style="display: flex;justify-content: end; margin: 45px 0 0 0;align-items: center;">
          <div style="font-size: 14px;color: #666666;line-height: 16px;margin-right: 15px;">每页10条 共{{ total }}条数据</div>
          <el-pagination background layout="prev, pager, next" :total="total" @current-change="handleCurrentChange" />
        </div>
      </div>
      <div v-else style="display: flex;justify-content: center;flex-direction: column;align-items: center;">
        <img src="@/assets/images/icon_nodate.png"  width="200" height="200" />
        暂无数据
      </div>
    </div>
    <el-dialog
      v-model="dialogVisible"
      width="600"
      :title="dialogTip"
      style="max-height: 50vh;"
    >
      <div style="height: 40vh;overflow-y: scroll;">
        {{ dialogContent }}
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { ref,onMounted,watch } from 'vue';
import { searchFADatabase,searchFADatabaseSq } from '../../api/reports'
import { useRoute } from 'vue-router';
  
export default {
  name: 'MyForm',
  setup() {
    const route = useRoute()
    
    const form = ref({
      sequence:'',
      species: route.query?route.query.keyword:'',
      gene:'',
      currentPage:1
    })
    const result = ref([])
    const total = ref(0)
    const dialogVisible = ref(false)
    const dialogTip = ref('序列编号')
    const dialogContent = ref('')

    const fullscreenLoading = ref(false)

    async function searchResult(page){
      result.value = []
      form.value.currentPage = page
      fullscreenLoading.value = true
      let summary = await searchFADatabase(form.value)
      fullscreenLoading.value = false
      result.value = summary.data.data
      total.value = summary.data.total
    }
    
    function resetForm(){
      form.value = {
        sequence:'',
        species:'',
        gene:'',
        currentPage:1,
        total
      }
    }

    function handleCurrentChange(val){
      searchResult(val)
    }

    async function openDialog(v1,v){
      dialogContent.value = ''
      let summary = await searchFADatabaseSq({
        'sequence_id':v
      })
      dialogTip.value = '序列编号:' + v1
      dialogContent.value = summary.data.sequenceInfo
      dialogVisible.value = true
    }
    onMounted(() => {
      searchResult()
    });

    return {
      form,
      result,
      total,
      dialogVisible,
      dialogTip,
      dialogContent,
      fullscreenLoading,
      searchResult,
      resetForm,
      handleCurrentChange,
      openDialog
    }
  }
};
</script>

<style scoped>
.readmore{
  color: #3564A8;
}
.readmore:hover{
  text-decoration: solid;
  text-decoration-color: #3564A8;
}
.seabackground{
  background-image: url(@/assets/images/date_bg.png);
  background-size: cover;
  width: 100vw;
  padding:20px 0 10px 0;
}
.search{
  margin:0 auto;
  background-color: #fff;
  width: 1360px;
  padding:23px 20px;
  margin-bottom: 10px;
}
.search .form-label{
  width: 280px;
  margin-bottom: 30px;
}
.form-inline{
  width:100%;
  display: flex;
  justify-content: space-between;
  height: 34px;
  flex-wrap: wrap;
}
.form-inline .el-select{
  width:210px;
  height: 34px;
  line-height: 34px;
}
.form-inline .search_button{
  width:230px;
  height: 34px;
  line-height: 34px;
}
.el-form--inline .el-form-item{
  margin: 0;
}
.search-result{
  margin:0 auto 10px auto;
  background-color: #fff;
  width: 1360px;
  padding:23px 20px 20px 20px;
}
.search-result .search-title{
  width: 180px;
  height: 20px;
  line-height: 20px;
  font-weight: bold;
  font-size: 20px;
  color: #333333;
  border-left:2px solid #3564A8;
  padding-left: 11px;
  margin-bottom: 24px;
}
::v-deep .el-table .el-table__header-wrapper th {
  background-color: #F0F2F5;
  color: #535A6D;
}
.searh-table{
  overflow: scroll;
  min-height: calc(100vh - 571px);
}
.reset-btn, .submit-btn{
  width: 130px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  border-radius: 4px;
}
.reset-btn{
  background-color: #F0F2F5;
  color: #535A6D;
  border: 1px solid #F0F2F5;
}
.submit-btn{
  background-color: #3564A8;
  color: #FFFFFF;
  border: 1px solid #3564A8;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .search,.search-result{
    width: 1160px;
  }
}
</style>