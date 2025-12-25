<template>
  <div class="seabackground">
    <div class="search">
      <div style="color: #333333;">BLAST搜索</div>
      <el-form :inline="true" :rules="rules" ref="formRef" :model="form" style="display:flex;justify-content:space-between;flex-wrap:wrap;margin-top: 20px;align-items: end;">
        <el-form-item prop="query_sequence">
          <el-input v-model="form.query_sequence" class="form-label text-input" resize="none" :rows="3"  type="textarea" placeholder="请输入序列（FASTA格式）"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm('formRef')" class="submit-btn" :loading="loading_status" :disabled="loading_status">提交搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="search-result">
      <div style="display:flex;justify-content:space-between;align-items: center;margin-bottom: 20px;">
        <div class="search-title">BLAST搜索结果</div>
        <div style="display:flex;align-items: center;">
          <div class="row-select">选择列</div>
          <el-popover :visible="visible" placement="top" :width="160">
            <el-checkbox-group v-model="columnList_sel">
              <el-checkbox v-for="key in columnList" :label="key" />
            </el-checkbox-group>
            <div style="text-align: right; margin: 0">
              <el-button size="small" text @click="visible = false">取消</el-button>
              <el-button size="small" type="primary" @click="conformSelect">确认</el-button
              >
            </div>
            <template #reference>
              <div @click="showPop" style="width: 190px;min-height: 32px;line-height:32px;margin-right: 8px;color:#D4D4D4;border:1px solid #E5E5E5;font-size: 14px;border-radius:0 4px 4px 0 ;padding-left: 14px;">请选择列</div>
            </template>
          </el-popover>
          <el-button type="primary" @click="blastDownloadFile" class="submit-btn" :disabled="loading_status">下载结果</el-button>
        </div>
      </div>
      <div v-if="total>0" style="width: 100%;">
        <el-table
          :data="result"
          class="searh-table"
          :fit="false" 
        >
          <el-table-column v-for="key in columnList_display" :prop="key" :label="key" sortable :min-width="150" show-overflow-tooltip></el-table-column>
        </el-table>
        <div style="display: flex;justify-content: end; margin: 45px 0 0 0;align-items: center;">
          <div style="font-size: 14px;color: #666666;line-height: 16px;margin-right: 15px;">每页10条 共{{ total }}条数据</div>
          <el-pagination background layout="prev, pager, next" :total="total" @current-change="handleCurrentChange" />
        </div>
      </div>
      <div v-else style="display: flex;justify-content: center;flex-direction: column;align-items: center;min-height: 50vh;">
        <img src="@/assets/images/icon_nodate.png"  width="200" height="200" />
        暂无数据
      </div>
    </div>
  </div>
</template>
<script>
import { ref,onMounted,watch } from 'vue';
import { blastAll,blastByPage,blastDownload } from '../../api/reports'
import { useRoute } from 'vue-router';
import { ClickOutside as vClickOutside } from 'element-plus'
import { ElMessage } from 'element-plus';
  
export default {
  name: 'MyForm',
  setup() {
    const route = useRoute()
    const form = ref({
      query_sequence:'',
    })
    const search = ref({
      file_name:'',
      currentPage:1,
      perPage:10
    })
    const result = ref([])
    const total = ref(0)
    const columnList = ref([])
    const columnList_sel = ref([])
    const columnList_display = ref([])
    const checkAll = ref(false)
    const indeterminate = ref(false)
    const loading_status = ref(false)
    const rules = {
      query_sequence: [
        { required: true, message: '请输入序列（FASTA格式）', trigger: 'blur' },
      ],
    };
    const formRef = ref(null);

    const submitForm = async (formName) => {
      formRef.value.validate((valid) => {
        console.log(valid)
        if (valid) {
          loadBlast()
        }else{
          loading_status.value = false
        }
      })
    }

    async function loadBlast(){
      loading_status.value = true
      let summary = await blastAll(form.value)
      if(summary.code=='00000500'){
        ElMessage({
          message: summary.data.error,
          type: 'error',
        })
        loading_status.value = false
      }else if(summary.errorCode){
        loading_status.value = false
      }else{
        search.value.file_name = summary.data.fileName
        searchBlast(1)
      }
    }

    async function blastDownloadFile(){
      //await blastDownload(search.value.file_name)
      window.open('http://47.96.130.254:8112/v1/server/blast/download?file_name='+search.value.file_name, '_blank');
    }

    async function searchBlast(val){
      search.value.currentPage = val
      let summary = await blastByPage(search.value)
      if(summary.errorCode){
        loading_status.value = false
        result.value = []
        total.value = 0
        columnList.value = []
        columnList_sel.value = columnList.value
        conformSelect()
      }else{
        result.value = summary.data.data
        total.value = summary.data.total
        columnList.value = Object.keys(summary.data.data[0])
        columnList_sel.value = columnList.value
        conformSelect()
      }
      loading_status.value = false
    }

    function handleCurrentChange(val){
      searchBlast(val)
    }

    watch(
      () => columnList_sel,
      (val) => {
        if (val.length === 0) {
          checkAll.value = false
          indeterminate.value = false
        } else if (val.length === columnList.value.length) {
          checkAll.value = true
          indeterminate.value = false
        } else {
          indeterminate.value = true
        }
      },
      { immediate: true } // 设置 immediate: true 以确保组件挂载时立即执行一次回调
    );

    function handleCheckAll (val){
      indeterminate.value = false
      if (val) {
        columnList_sel.value = columnList.value
      } else {
        columnList_sel.value = []
      }
    }
    const visible = ref(false)
    const widthsum = ref(0)
    function conformSelect(){
      visible.value = false
      columnList_display.value = columnList_sel.value
      widthsum.value = 0
      columnList_display.value.forEach(item=>{
        widthsum.value += (getTextWidth(item)+70)
      })
    }

    function getTextWidth (str) {
      let width = 0
      const html = document.createElement('span')
      html.innerText = str
      html.className = 'getTextWidth'
      document.querySelector('body').appendChild(html)
      width = document.querySelector('.getTextWidth').offsetWidth
      document.querySelector('.getTextWidth').remove()
      return width
    }

    function showPop(){
      if(total.value>0){
        visible.value = true
      }
    }

    return {
      form,
      result,
      total,
      columnList,
      columnList_sel,
      columnList_display,
      checkAll,
      indeterminate,
      visible,
      loading_status,
      widthsum,
      rules,
      formRef,
      loadBlast,
      handleCurrentChange,
      handleCheckAll,
      conformSelect,
      blastDownloadFile,
      showPop,
      submitForm
    }
  }
};
</script>

<style scoped>
.row-select{
  width: 80px;
  height: 32px;
  background: #F0F2F5;
  border-radius: 4px 0px 0px 4px;
  border: 1px solid #E8E8E8;
  line-height: 32px;
  text-align: center;
  color: #333333;
  font-size: 14px;
  display: inline-block;
  border-right: none;
}
::v-deep .search-result .el-select__wrapper{
  line-height: 34px;
  min-height: 34px;
  border-radius: 0 4px 4px 0;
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
.text-input{
  width: 1222px;
  height: 74px;
  overflow: hidden;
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
}
::v-deep .el-table .el-table__header-wrapper th {
  background-color: #F0F2F5;
  color: #535A6D;
}
.searh-table{
  min-height: 500px;
  overflow: scroll;
}
.submit-btn{
  width: 130px;
  height: 34px;
  line-height: 34px;
  font-size: 14px;
  border-radius: 4px;
  background-color: #3564A8;
  color: #FFFFFF;
  border: 1px solid #3564A8;
}
.text-input .el-input__wrapper{
  height: 74px;
}
@media (max-width: 1920px) {
  .search,.search-result{
    width: 1160px;
  }
  .text-input{
    width: 1022px;
  }
}
</style>