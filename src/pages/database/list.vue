<template>
  <div class="seabackground">
    <div class="search">
      <el-form :inline="true" :model="form" class="form-inline">
        <el-form-item>
          <el-select
            v-model="form.feature"
            placeholder="选择物种特征"
            clearable
          >
            <el-option v-for="(value, key) in fealist" :key="key" :label="value" :value="key" />
          </el-select>
          <el-button type="primary" @click="searchResult" class="submit-btn">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="search-result">
      <div class="search-title">长江水产品数据概览</div>
      <div style="margin-bottom: 20px;">长江水产品溯源数据库收集了长江刀鲚、黄鳝、团头鲂等重要水产品的脂肪酸组分、转录组、氨基酸谱、代谢组谱、肠道微生物谱、稳定同位素、矿物元素图谱和耳石生境等特征数据，并搭载了自动评估判定分析软件，可实现长江重要水产品在线查证溯源功能</div>
      <el-table
        :data="result"
        style="width: 100%"
        class="searh-table"
        v-if="total>0"
        show-summary="true"
        sum-text="合计"
      >
        <el-table-column
        v-for="column in result_column"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        sortable
        ></el-table-column>
      </el-table>
      <div v-else style="display: flex;justify-content: center;flex-direction: column;align-items: center;">
        <img src="@/assets/images/icon_nodate.png"  width="200" height="200" />
        暂无数据
      </div>
    </div>
  </div>
</template>
<script>
import { ref,onMounted,watch } from 'vue';
import { getFeatureList,searchDatabase,searchFADatabase } from '../../api/reports'
import { useRoute } from 'vue-router';
  
export default {
  name: 'MyForm',
  setup() {
    const route = useRoute()
    
    const form = ref({
      feature:route.query?route.query.keyword:'',
    })
    const form2 = ref({
      species: ''
    })
    const fealist = ref({})
    const result = ref([])
    const result_column = ref([])
    const total = ref(0)
    async function getFeaList(){
      fealist.value = {}
      let summary = await getFeatureList(form.value)
      fealist.value = summary.data.feature
    }

    async function searchResult(){
      result.value = []
      let summary = await searchDatabase(form.value)

      // 数据转换逻辑
      const categories = summary.data?Object.keys(summary.data):[];
      let firstCategoryItems = []

      const dynamicColumns = [
        { prop: '物种特征', label: '物种特征' }
      ];
      const valueColumns = []
      categories.forEach(item=>{
        firstCategoryItems.push(...Object.keys(summary.data[item])) 
      })
      firstCategoryItems = [...new Set(firstCategoryItems)]

      firstCategoryItems.forEach(itemKey => {
        valueColumns.push({
          prop: itemKey,
          label: itemKey.charAt(0).toUpperCase() + itemKey.slice(1) // 动态生成标签，例如“草鱼数量”
        });
      });
      
      // 生成表格数据
      const formattedData = [];
      for (const key in summary.data) {
        let temp = {}
        temp['物种特征'] = key
        let sum_count = 0
        valueColumns.forEach((value1,index1)=>{
          temp[value1.prop] = summary.data[key].hasOwnProperty(value1.prop)?summary.data[key][value1.prop]['number']:0
          sum_count += temp[value1.prop]
        })
        temp['总计'] = sum_count
        formattedData.push(temp)
      }
      
      result.value = formattedData
      total.value = formattedData.length
      
      // 设置列定义
      dynamicColumns.push(...valueColumns)
      dynamicColumns.push({
        prop:'总计',
        label:'总计'
      })
      result_column.value = dynamicColumns;
    }

    const result2 = ref([])
    const total2 = ref(0)

    async function searchResult2(page){
      result2.value = []
      form2.value.currentPage = page
      let summary = await searchFADatabase(form2.value)
      result2.value = summary.data.data
      total2.value = summary.data.total
    }

    function handleCurrentChange(val){
      searchResult2(val)
    }

    onMounted(() => {
      getFeaList()
      searchResult()
      searchResult2()
    });

    return {
      form,
      fealist,
      result,
      result_column,
      total,
      form2,
      result2,
      total2,
      searchResult,
      searchResult2,
      handleCurrentChange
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
  margin:10px auto 0 auto;
  background-color: #fff;
  width: 1360px;
  padding:23px 20px;
}
.search-result .search-title{
  width: 380px;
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
  min-height: calc(100vh - 571px);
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
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .search,.search-result{
    width: 1160px;
  }
}
</style>