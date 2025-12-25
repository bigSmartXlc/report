<template>
  <div class="top-menu-title">
    {{ currentPathName }}<span>/ {{ currentPathEnName }}</span>
  </div>
  <div class="content">
    <div class="breadcrumb">
      当前位置：
      <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ currentPathName }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="new-detail">
      <div class="left-menu">
        <div class="leftmenu-container">
          <div class="menu-title">
            <img src="@/assets/images/intro_icon_logo.png" width="40" style="margin: 15px;"/>
            {{ currentPathName }}
          </div>
          <div v-for="item in leftMenu" class="menu-item" @click="navigateToTarget('/menu/'+item.id)">
            <div v-if="item.type==1">
              {{ item.name }}
              <div class="menu-current" v-if="item.id==form.id"><img src="@/assets/images/intro_bg_sel.png"  /></div>
            </div>
          </div>
        </div>
        <div style="height: 150px;margin-bottom: 18px;">
          <video autoplay muted loop>
            <source src="@/assets/images/left.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      <div class="news-list">
        <div class="list-title">
          <div>{{ currentPathName }}</div>
        </div>
        <div v-if="total>0">
          <div v-for="item in results" >
            <div class="subnews" @click="navigateToTarget('/view/'+item.id,1)">
              <div class="subnews-title text-ellipsis"><span class="block"></span>{{ item.title }}</div>
              <div class="subnews-date">{{ formatDate(item.createdAt) }}</div>
            </div>
            <div style="width: 100%;height: 0px;border-top: 1px dashed #DADADA;"></div>
          </div>
          <div style="display: flex;justify-content: end; position: absolute;bottom: 45px;right: 25px;">
            <el-pagination background layout="prev, pager, next" :total="total" @current-change="handleCurrentChange" />
          </div>
        </div>
        <div v-else style="display: flex;justify-content: center;height: 100%;flex-direction: column;align-items: center;">
          <img src="@/assets/images/icon_nodate.png" width="200" height="200" />
          暂无数据
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { ref,onMounted,watch } from "vue";
import { getNews } from '../../api/reports'
import { ArrowRight } from '@element-plus/icons-vue'
import { useRoute,useRouter } from 'vue-router';
  
export default {
  setup() {
    let results = ref([]) 
    const total = ref(0)
    const current = ref(1)
    const route = useRoute()
    const router = useRouter()
    const currentPathName = ref('')
    const currentPathEnName = ref('')
    const form = ref({
      navId: 1,
      currentPage:1,
      perPage:10,
      search: route.query?route.query.keyword:''
    })
    const leftMenu = ref([])
    leftMenu.value = JSON.parse(localStorage.getItem('menuList'))

    async function getList(id,page){
      results.value = []
      form.value.navId = id
      form.value.currentPage = page
      if(form.value.navId==0){
        delete form.value.navId;
      }
      let summary = await getNews(form.value)
      if(summary.data){
        results.value = summary.data.data
        total.value = summary.data.total
        current.value = summary.data.currentPage
        currentPathName.value = summary.data.navName

        leftMenu.value.forEach(item=>{
          if(currentPathName.value == item.name){
            currentPathEnName.value = item.alias_name
          }
        })
      }
      if(id==0){
        currentPathName.value = '搜索结果'
        currentPathEnName.value = 'Search Results'
      }
    }

    function handleCurrentChange(val){
      getList(route.params.id,val)
    }

    function navigateToTarget(target, type) {
      if(type===1){
        window.open(router.resolve({ path: target }).href, '_blank');
      }else{
        router.push({ path: target });
      }
    }

    function formatDate(date) {
      const dateObj = new Date(date);
      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1
      const day = String(dateObj.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    onMounted(() => {
      getList(route.params.id,1)
    });

    watch(
      () => route.params.id,
      (newVal, oldVal) => {
        form.value.id = newVal
        getList(newVal,1)
      },
      { immediate: true } // 设置 immediate: true 以确保组件挂载时立即执行一次回调
    );

    return {
      results,
      ArrowRight,
      total,
      current,
      leftMenu,
      form,
      navigateToTarget,
      formatDate,
      currentPathName,
      handleCurrentChange,
      currentPathEnName
    };
  },
}
</script>
  
<style scoped>
.top-menu-title{
  height: 280px;
  background-image: url(@/assets/images/intro_bg.png);
  color:#FFFFFF;
  font-size: 30px;
  line-height: 280px;
  padding: 0 calc(50vw - 700px);
}
.top-menu-title span{
  font-size: 16px;
  margin-left:19px ;
}
.breadcrumb{
  height: 40px;
  display: flex;
  justify-content: start;
  align-items: center;
  font-size: 14px;
  color: #6C7786;
}
.el-breadcrumb__inner a, .el-breadcrumb__inner.is-link{
  color: #6C7786;
  font-weight: Regular;
}
.content{
  padding: 0 calc(50vw - 700px);
  background: #f8f8f8;
}
.leftmenu-container{
  background: #FFFFFF;
  width: 260px;
  margin:0 20px 20px 0;
}
.menu-title{
  background-image: url(@/assets/images/intro_bg_nav.png);
  height: 70px;
  display: flex;
  justify-content: start;
  align-items: center;
  margin-bottom: 20px;
}
.menu-item{
  line-height: 50px;
  text-align: center;
  position: relative;
  cursor: pointer;
}
.menu-current img{
  height: 50px;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
.new-detail{
  display: flex;
  justify-content: start;
}
.left-menu{
  width: 260px;
  margin-right: 20px;
}
.left-menu .menu-title{
  font-size: 20px;
  color: #FFFFFE;
  font-weight: bold;
}
.left-menu video{
  width: 260px;
  height: 150px;
}
.news-list{
  margin-bottom: 20px;
  width:1350px;
  padding:0 25px 122px 25px;
  background-color: #FFFFFF;
  min-height: 742px;
  position: relative;
}
.list-title{
  width: 100%;
  font-size: 20px;
  color: #3564A8;
  border-bottom: 1px solid #3564A8;
}
.list-title div{
  border-bottom: 4px solid #3564A8;
  width: fit-content;
  line-height: 66px;
}
.subnews{
  display: flex;
  justify-content: space-between;
  align-items: center;
  line-height: 60px;
  cursor: pointer;
}
.subnews-title{
  color: #333333;
  font-size:14px;
}
.block{
  width: 8px;
  height: 8px;
  background-color: #F3F3F3;
  border: 1px #DCDCDC;
  display: inline-block;
  margin-right: 26px;
}
.subnews-date{
  font-size: 14px;
  color: #999999;
  min-width:100px;
  text-align: right;
}
::v-deep .el-pagination.is-background .btn-next.is-disabled, .el-pagination.is-background .btn-next:disabled, .el-pagination.is-background .btn-prev.is-disabled, .el-pagination.is-background .btn-prev:disabled, .el-pagination.is-background .el-pager li.is-disabled, .el-pagination.is-background .el-pager li:disabled{
  background-color: #FFFFFE;
  border: 1px solid #E3E3E3;
}
::v-deep .el-pagination.is-background .btn-next, .el-pagination.is-background .btn-prev, .el-pagination.is-background .el-pager li{
  background-color: #FFFFFE;
  border: 1px solid #E3E3E3;
  color: #333333;
}
::v-deep .el-pagination.is-background .btn-next.is-active, .el-pagination.is-background .btn-prev.is-active, .el-pagination.is-background .el-pager li.is-active{
  color: #3564A8;
  border-color: #3564A8;
  background-color: #FFFFFF;
}
::v-deep .el-pagination.is-background .el-pager li:hover{
  color: #3564A8;
}
::v-deep .el-pagination.is-background .el-pager li.is-active{
  color: #FFFFFF;
  border-color: #3564A8;
  background-color: #3564A8;
}
::v-deep .el-breadcrumb__inner a, .el-breadcrumb__inner.is-link{
  font-weight: 400;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .top-menu-title, .content{
    padding: 0 calc(50vw - 600px);
  }
  .news-list{
    width: 1150px;
  }
}
</style>
  