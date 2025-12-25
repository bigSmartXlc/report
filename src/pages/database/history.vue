<template>
  <div class="seabackground">
    <div class="search-result">
      <div class="search-title">上传记录</div>
      <div v-if="total>0">
        <el-table
          :data="result"
          style="width: 100%"
          class="searh-table"
        >
          <el-table-column prop="upload_time" label="上传时间" sortable></el-table-column>
          <el-table-column prop="species_name" label="物种特征"></el-table-column>
          <el-table-column prop="features" label="物种名称"></el-table-column>
          <el-table-column prop="apply_status" label="审核状态"></el-table-column>
          <el-table-column label="显示图片">
            <template #default="scope">
              <el-link type="primary" @click="openDialog(scope.row.image_url)" class="readmore" :underline="false">显示图片</el-link>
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
    <div class="search-result" style="margin-top: 10px;display: none;">
      <div class="search-title">物种溯源记录</div>
      <div>
        <el-table
          style="width: 100%"
          class="searh-table"
        >
          <el-table-column label="溯源时间" sortable></el-table-column>
          <el-table-column label="形态特征"></el-table-column>
          <el-table-column label="分子特征"></el-table-column>
          <el-table-column label="文件"></el-table-column>
          <el-table-column label="溯源状态"></el-table-column>
          <el-table-column label="操作"></el-table-column>
        </el-table>
        <div style="display: flex;justify-content: end; margin: 45px 0 0 0;align-items: center;">
          <div style="font-size: 14px;color: #666666;line-height: 16px;margin-right: 15px;">每页10条 共0条数据</div>
          <el-pagination background layout="prev, pager, next" :total="0" @current-change="handleCurrentChange" />
        </div>
      </div>
    </div>
    <el-dialog
      v-model="dialogVisible"
      width="600"
      title="图片"
      style="max-height: 50vh;"
    >
      <div style="height: 40vh;overflow-y: scroll;">
        <img :src="dialogContent" width="100%">
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { ref,onMounted,watch } from 'vue';
import { userHistroy } from '../../api/reports'
import { useRoute } from 'vue-router';
  
export default {
  name: 'MyForm',
  setup() {
    const route = useRoute()
    const form = ref({
      currentPage:1,
      perPage:10
    })
    const dialogVisible = ref(false)
    const dialogContent = ref('')
    
    const result = ref([])
    const result_column = ref([])
    const total = ref(0)

    async function searchResult(){
      result.value = []
      let summary = await userHistroy(form.value)
      result.value = summary.data.data
      total.value = summary.data.total
    }


    function handleCurrentChange(val){
      form.value.currentPage=val
      searchResult()
    }

    async function openDialog(v1){
      dialogContent.value = v1
      dialogVisible.value = true
    }

    onMounted(() => { 
      searchResult()
    });

    return {
      result,
      result_column,
      total,
      dialogVisible,
      dialogContent,
      searchResult,
      handleCurrentChange,
      openDialog
    }
  }
};
</script>

<style scoped>
.seabackground{
  background-image: url(@/assets/images/date_bg.png);
  background-size: cover;
  width: 100vw;
  padding:20px 0;
}
.search{
  margin:0 auto;
  background-color: #fff;
  width: 1200px;
  padding:23px 20px;
}
.form-inline{
  width:100%;
  display: flex;
  justify-content: space-between;
  height: 34px;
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
  margin:0 auto 0 auto;
  background-color: #fff;
  width: 1200px;
  padding:23px 20px;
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
::v-deep .el-table tr{
  height: 50px;
  line-height: 50px;
}
::v-deep .el-select__wrapper{
  min-height: 34px;
}
.searh-table{
  overflow: scroll;
}
.submit-btn{
  width: 50px;
  height: 34px;
  line-height: 34px;
  font-size: 14px;
  border-radius: 4px;
  background-color: #3564A8;
  color: #FFFFFF;
  border: 1px solid #3564A8;
  margin-left: 8px;
}
</style>