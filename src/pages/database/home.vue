<template>
  <div>
    <div class="background-video-container">
      <video class="background-video" autoplay muted loop>
        <source src="@/assets/images/background.mp4" type="video/mp4">
        Your browser does not support the video tag.
      </video>
      <div class="content-overlay">
        <div class="data-display">已收入 <span>{{ total.toLocaleString() }}</span> 数据</div>
        <el-input v-model="kw" style="width:750px;height:52px;margin:55px 0 34px 0;" placeholder="搜索物种名(分子指纹标签数据库)">
          <template #append>
            <el-button @click="search" style="width:160px;height:52px;background-color: #3171AE;color:#FFFFFF;border-radius: inherit;display:flex;">
              搜索
            </el-button>
          </template>
        </el-input>
        <div style="color:#47688C;font-size: 16px;display: flex;justify-content: center;">物种特征：
          <div v-for="item, key in results" @click="navigateToTarget('/database/list',key)" class="hot-search">{{ item }}</div>
        </div>
      </div>
    </div>
  </div>
  <div style="display: flex;flex-direction:column;align-items: center;margin-top: 39px;">
    <div style="font-size: 44px;color: #333333;margin-bottom: 29px;font-weight: bold;">数据库介绍</div>
    <div style="color: #999999;width: 50%;text-align: center;">长江水产品溯源数据库收集了长江刀鲚、黄鳝、团头鲂等重要水产品的脂肪酸组分、转录组、氨基酸谱、代谢组谱、肠道微生物谱、稳定同位素、矿物元素图谱和耳石生境等特征数据，并搭载了自动评估判定分析软件，可实现长江重要水产品在线查证溯源功能</div>
  </div>
  <div class="card-container">
    <div style="margin: 38px 25px 55px 55px;">
      <h3 style="position: relative;">
        数据主要功能
        <img src="@/assets/images/date_icon_fun.png" class="function-img" />
      </h3>
      <h4>信息记录与追踪</h4>
      <p>数据库详细记录了水产品从养殖、捕捞、加工到销售的每一个环节的信息，包括产品的生产日期、地点、使用的饲料和药品等</p>
      <h4>质量监管与安全保障</h4>
      <p>通过溯源系统，监管部门可以实时监控水产品的质量状况，及时发现和处理潜在的安全问题。例如，利用分子指纹和代谢组学等技术，可以有效甄别非法捕捞的渔获物。</p>
      <h4>数据共享与分析</h4>
      <p>数据库支持数据的共享和分析，帮助企业和政府部门进行决策支持和资源优化配置。通过数据分析评估不同养殖区的生态环境状况和产品质量，从而制定更科学的养殖策略</p>
      <el-button type="primary" @click="navigateToTarget('/database/list/1')">
        了解详情<el-icon class="el-icon--right"><img src="@/assets/images/date_icon_arrow.png" /></el-icon>
      </el-button>
    </div>
    <img src="@/assets/images/date_icon_intro.png" class="leftimg" />
  </div>
  <!-- <div class="distribute">
    <div style="font-size: 36px;color: #333333;margin-bottom: 29px;">长江水产品溯源数据分布图</div>
    <div style="color: #999999;">Distribution Map of Traceability Data for Yangtze River Aquatic Products</div>
    <img src="@/assets/images/date_icon_pic.png" style="margin: 38px 0 50px 0;" />
  </div> -->
</template>
<script>
import { ref,onMounted } from "vue";
import { useRouter } from 'vue-router';
import { hotSearch } from '@/api/reports'

export default {
  setup() {
    const kw = ref('')
    const router = useRouter()
    const results = ref([])
    const total = ref(0)
    function search(){
      router.push({
        path: '/database/list/fa',
        query: { keyword: kw.value }
      })
    }
    
    async function databaseSearch(){
      results.value = []
      let summary = await hotSearch()
      results.value = summary.data.hotSearch
      total.value = summary.data.total
    }

    function navigateToTarget(target,v) {
      router.push({ 
        path: target,
        query: { keyword: v }
      });
    }

    onMounted(() => {
      databaseSearch()
    });

    return {
      search,
      kw,
      navigateToTarget,
      results,
      total
    };
  },
}
</script>

<style scoped>
.hot-search{
  margin: 0 5px;
  cursor: pointer;
}
.hot-search:hover{
  text-decoration: underline;
}
::v-deep .el-input__inner::placeholder { /* 所有浏览器 */
  color: #758FA8;
}
.distribute{
  text-align: center;
}
.background-video-container {
  position: relative;
  width: 100%;
  height: 491px;
  overflow: hidden;
}
 
.background-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; /* 确保视频覆盖整个容器 */
  z-index: -1; /* 将视频放置在背景层 */
}
.content-overlay {
  position: relative;
  z-index: 1; /* 确保内容在视频之上 */
  color: white; /* 根据需要调整文本颜色 */
  text-align: center;
  top: 50%;
  transform: translateY(-50%); /* 垂直居中 */
}
.data-display{
  font-size: 28px;
  color: #222222;
}
.data-display span{
  font-size: 40px;
  background: -webkit-linear-gradient(#3F71B8, #004B96);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block; 
}
.card-container{
  width: 62%;
  height: 530px;
  background-image: url(@/assets/images/date_bg_intro.png);
  border-radius: 30px;
  margin: 50px auto 88px auto;
  display: flex;
}
.function-img{
  position: absolute;
  left: 0px;
  top: -27px;

}
.card-container img.leftimg{
  width: 40%;
  margin: 38px;
  object-fit: contain;
}
.card-container h3{
  font-size: 26px;
  color:#3564A8;
}
.card-container h4{
  font-size: 16px;
  color:#3564A8;
  line-height: 30px;
  margin: 0;
  background: rgba(53, 100, 168, 0.08);
  width: fit-content;
  padding:0 9px;
}
.card-container p{
  font-size: 14px;
  color:#999999;
  font-weight: 400;
  line-height: 20px;
  margin:11px 0 25px 5px;
}
</style>
