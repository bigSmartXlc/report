<template>
  <div class="top-menu-title">
    {{ news_detail.navName }}<span>/ {{ news_detail.alias_name }}</span>
  </div>
  <div class="content">
    <div class="breadcrumb">
      当前位置：
      <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/menu/'+news_detail.navId }">{{ news_detail.navName }}</el-breadcrumb-item>
          <el-breadcrumb-item>新闻详情</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="container">
      <div class="title">{{ news_detail.title }}</div>
      <div class="date">发布时间：{{ news_detail.createdAt }}</div>
      <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;"></div>
      <div class="detail" v-html="news_detail.content"></div>
    </div>
  </div>
</template>
<script>
import { ref, onMounted } from "vue";
import { getNewsDetail } from '../../api/reports'
import { ArrowRight } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router';

export default {
  setup() {
    const news_detail = ref({})
    const route = useRoute()

    async function getDetail(){
      news_detail.value = {}
      let summary = await getNewsDetail(route.params.id)
      news_detail.value = summary.data
    }
    
    onMounted(() => {
      getDetail()
    });

    return {
      news_detail,
      ArrowRight
    };
  },
}
</script>
<style>
.datail, .detail p{
  color:#333333;
  line-height: 24px;
  text-indent: 2em;
  display:flex;
}
.detail img{
  width:80% !important;
  height: fit-content !important;
  margin: 0 auto;
  display: block;
}
</style>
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
  padding: 0 calc(50vw - 700px) 20px calc(50vw - 700px);
  background: #f8f8f8;
  min-height: calc(100vh - 853px);
}
.container{
  padding: 90px;
  background: #ffffff;
}
.title{
  font-size:24px;
  font-weight: bold;
  color: #3564A8;
  margin-bottom: 27px;
  text-align: center;
  
}
.date{
  color:#666666;
  text-align: center;
  margin-bottom: 27px;
}
::v-deep .el-breadcrumb__inner a, .el-breadcrumb__inner.is-link{
  font-weight: 400;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .top-menu-title{
    padding: 0 calc(50vw - 600px);
  }
  .content{
    padding: 0 calc(50vw - 600px) 20px calc(50vw - 600px);
  }
  .container{
    padding: 80px;
  }
}
</style>
  