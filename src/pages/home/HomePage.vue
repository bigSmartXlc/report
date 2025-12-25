<template>
  <div class="content">
    <div class="news-container">
      <div class="image-container">
        <el-carousel indicator-position="none" style="aspect-ratio: 2/1;" @change="changeSlider">
          <el-carousel-item v-for="(item,index) in newslist" :key="item">
            <img v-lazy="item.imgUrl" width="100%" class="new-img" @click="navigateToTarget('/view/'+item.id)" />
          </el-carousel-item>
        </el-carousel>
        <div class="overlay">
          <div class="overlay-content">
            <span class="text text-ellipsis" style="width: 80%;">{{ newsActiveImg.briefContent }}</span>
            <span class="page-info">0{{ newsActiveImg.index+1 }} / 0{{ newslist.length }}</span>
          </div>
        </div>
      </div>
      <div class="text-contailer">
        <div class="sub-menu">
          <div v-for="item in subMenus" @mouseenter="changeSubmenu(item.id)" style="cursor: pointer;">
            <div :class="item.id==subMenusActive?'sub-menu-item-active':'sub-menu-item'">{{ item.name }}</div>
          </div>
        </div>
        <div v-for="(item, index) in newslist" class="margin-same">
          <div class="news" @click="navigateToTarget('/view/'+item.id)">
            <div class="news-title text-with-ellipsis" style="width: 80%;">{{ item.title }}</div>
            <div class="news-content">{{ item.briefContent }}</div>
            <div class="news-date-active">{{ formatDate(item.createdAt) }}</div>
            <div class="news-date">
              {{ formatDate(item.createdAt) }}
            </div>
          </div>
          <div class="margin-same" style="width: 100%;height: 0px;border-top: 1px dashed #DADADA;"></div>
        </div>
      </div>
    </div>
    <div style="display: flex;justify-content: start;">
      <div class="database" @click="navigateToTarget('/database/list/fa')" style="margin-right: 20px;">
        <img src="@/assets/images/index_icon_data2.png" />
        <div>
          <p class="chinese-name">长江水产品溯源数据库</p>
          <p class="english-name">Traceability database</p>
        </div>
      </div>
      <div class="database" @click="navigateToTarget('/database/list')">
        <img src="@/assets/images/index_icon_data1.png" />
        <div>
          <p class="chinese-name">物种溯源数据库</p>
          <p class="english-name">Molecular fingerprint tag database</p>
        </div>
      </div>
    </div>
    <div class="goverment-container">
      <div v-for="(item,key) in menu5list" class="goverment-item">
        <el-tabs v-model="activeName" class="tabs-item" @tab-click="navigateToTarget2(key)">
          <el-tab-pane :label="key" name="first">
            <div v-for="news in item">
              <div class="subnews" @click="navigateToTarget('/view/'+news.id)">
                <div class="subnews-title text-ellipsis"><span class="block"></span>{{ news.title }}</div>
                <div class="subnews-date">{{ formatDate(news.createdAt) }}</div>
              </div>
              <div style="width: 100%;height: 0px;border-top: 1px dashed #DADADA;margin: 9px 0;"></div>
            </div>
          </el-tab-pane>
          <!--
          <el-tab-pane :label="key" name="first" v-else>
            <div class="standard" @click="navigateToTarget('/view/'+news.id)">
              <div v-for="news in item" class="standard-item">
                <img src="@/assets/images/index_icon_nation.png" />
                <div class="text-ellipsis" style="width:70%">{{ news.title }}</div>
              </div>
            </div>
          </el-tab-pane>
          -->
        </el-tabs>
      </div>
    </div>
  </div>
</template>
<script>
import { ref,onMounted,onUnmounted } from "vue";
import { getNews,getSubMenuList,getHomepageNews } from '../../api/reports'
import { useRoute,useRouter } from 'vue-router';
import he from 'he';
import { ElCarousel } from "element-plus";

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const form = ref({
      navId: 1,
      currentPage:1,
      perPage:5,
      search:''
    })

    const newslist = ref([])
    const subMenus = ref([])
    const subMenusActive = ref("")
    const menu5list = ref({})

    const newsActive = ref("")
    const newsActiveImg = ref({})

    const activeName = ref("first")

    const menus = ref([])
    menus.value = JSON.parse(localStorage.getItem('menuList'))

    async function newList(){
      let summary = await getNews(form.value)
      newslist.value = []
      if (summary.code ==0) {
        summary.data.data.forEach(item=>{
          item.briefContent = he.decode(item.briefContent)
          newslist.value.push(item)
        })
        if(summary.data.total>0){
          newsActive.value = 0
          newsActiveImg.value = {
            'index': 0,
            'imgUrl': summary.data.data[0].imgUrl,
            'briefContent': he.decode(summary.data.data[0].title),
          }
        }else{
          newsActive.value = ""
          newsActiveImg.value = {
            'index': 0,
            'imgUrl': "",
            'briefContent': ""
          }
        }
      }
    }

    function changeSlider(v){
      newsActiveImg.value = {
        'index': v,
        'imgUrl': newslist.value[v].imgUrl,
        'briefContent': he.decode(newslist.value[v].title),
      }
    }

    async function subMenuList(){
      let summary = await getSubMenuList(1)
      if (summary.code ==0) {
        subMenus.value = summary.data
      }
      subMenusActive.value = subMenus.value[0].id
      form.value.navId = subMenus.value[0].id
      newList();
    }

    async function getNewsList(id){
      let summary = await getHomepageNews()
      menu5list.value = summary.data
    }
    
    function changeSubmenu(id){
      form.value.navId = id
      subMenusActive.value = id
      newList()
    }

    function formatDate(date) {
      const dateObj = new Date(date);
      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1
      const day = String(dateObj.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    
    function triggleClass(item){
      if (item.id == newsActive.value)
        return 'main'
      else
        return 'other'
    }
    
    function navigateToTarget(target) {
      if(target.indexOf('/database')!=-1 || target.indexOf('/view')!=-1){
        window.open(router.resolve({ path: target }).href, '_blank');
      }else{
        router.push({ path: target });
      }
    }
    
    function navigateToTarget2(tab){
      menus.value.forEach(item=>{
        if(item.name==tab){
          router.push({ path: item.path });
        }
      })
    }

    onMounted(() => {
      subMenuList();
      getNewsList();
    });

    return {
      formatDate,
      newslist,
      subMenus,
      subMenusActive,
      newsActive,
      newsActiveImg,
      triggleClass,
      activeName,
      changeSubmenu,
      navigateToTarget,
      menus,
      menu5list,
      navigateToTarget2,
      changeSlider
    };
  },
}
</script>

<style scoped>
.content{
  padding: 40px calc(50vw - 700px) 0 calc(50vw - 700px);
  background-color: #FFFFFF;
}
.el-carousel__item h3 {
  color: #475669;
  font-size: 14px;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
}
.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n+1) {
  background-color: #d3dce6;
}
.text-with-ellipsis{
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis; /* 使用省略号表示超出部分 */
}
.sub-menu{
  height: 60px;
  width: 100%;
  display: flex;
  align-items: center;
  background-color: #F7F7F7;
}
.sub-menu div{
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sub-menu-item-active{
  background: linear-gradient(to bottom, #3F71B8, #004B96);
  color:#FFFFFF;
}
.news-container{
  margin-bottom: 40px;
  display: flex;
  justify-content: space-between;
}
.database{
  height: 200px;
  display: flex;
  justify-content: start;
  padding-left: 62px;
  align-items: center;
  background-color: #F7F7F7;
  width: calc(50vw - 10px);
  cursor: pointer;
}
.database:hover{
  background-color:#F1F5FF;
}
.database p{
  margin: 10px 0;
}
.database img{
  width: 75px;
  height: 90px;
  margin-right: 38px;
}
.chinese-name{
  font-size: 20px;
  color: #333333;
}
.chinese-name:hover{
  color: #004B96;
}
.english-name{
  font-size: 16px;
  color: #999999;
}
.image-container{
  position: relative;
  height: 345px;
  width: 690px;
}
::v-deep .el-carousel__container {
	height: 345px;
}
.overlay{
  position: absolute;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.6);
  color: #FFFFFF;
  width: 100%;
}
.overlay .overlay-content{
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
  margin: 0 12px;
}
.text-contailer{
  width: calc(50% - 10px);
}
.news{
  font-size: 16px;
  color: #333333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  padding: 0 9px;
  line-height: 56px;
}
.news .news-content{
  display:none
}
.news.selected{
  display: block;
}
.news.selected .news-title{
  font-size: 26px;
  color: #333333;
  height: 35px;
  white-space: nowrap; /* 禁止文本换行 */
  overflow: hidden; /* 隐藏超出容器的部分 */
  text-overflow: ellipsis; /* 用省略号表示被截断的内容 */
}
.news.selected .news-content{
  font-size: 14px;
  color: #999999;
  display: block;
  line-height: 20px;
  height: 40px;
  margin-top: 10px;
  display: -webkit-box; /* 使用WebKit的弹性盒模型 */
  -webkit-line-clamp: 2; /* 限制显示的文本行数为2行 */
  -webkit-box-orient: vertical; /* 设置盒模型的方向为垂直 */
  overflow: hidden; /* 隐藏超出容器的部分 */
  text-overflow: ellipsis; /* 显示省略号 */
}
.news.selected .news-date{
  display: none;
}
.news .news-date-active{
  display: none;
}
.news.selected .news-date-active{
  display: block;
  text-align: right;
  font-size: 14px;
  color: #999999;
  margin-top: 10px;
}
.news .news-date{
  color: #999999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}
.news .news-date .div{
 font-size: 12px;
}
.news .news-date .date{
 font-size: 18px;
}
::v-deep .el-tabs__nav-wrap::after{
  display: none;
}
::v-deep .el-tabs__nav-wrap{
  background: linear-gradient(to bottom, #FAFAFA, #F3F3F3);
}
::v-deep .el-tabs__item{
  color: #333333;
  padding: 0 35px !important;
  height: 50px;
}
::v-deep .el-tabs__item.is-active{
  background: linear-gradient(to bottom, #3F71B8, #004B96);
  color: #FFFFFF;
}
::v-deep .el-tabs__active-bar.is-top{
  display: none !important;
}
.subnews{
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  height: 42px;
}
.subnews-title{
  color: #333333;
}
.subnews-title:hover{
  color: #004B96;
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
  padding-right: 5px;
}
.text-ellipsis {
  white-space: nowrap; /* 禁止文本换行 */
  overflow: hidden; /* 隐藏超出容器的部分 */
  text-overflow: ellipsis; /* 用省略号表示被截断的内容 */
}
.goverment-container{
  margin-top: 40px;
  display: flex;
  justify-content: space-between;
  align-items: top;
  flex-wrap: wrap;
}
.goverment-container .goverment-item:nth-child(odd){
  width: 690px;
  margin-bottom: 59px;
}
.goverment-container .goverment-item:nth-child(even){
  width: 690px;
  margin-bottom: 59px;
}
.standard{
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  cursor: pointer;
}
.standard-item{
  width:270px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #F1F5FF;
  height: 59px;
  margin-bottom:10px;
}
.standard-item img{
  width: 36px;
  margin:0 11px;
}
.new-img{
  height: 345px;
  object-fit: cover;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .content{
    padding: 40px calc(50vw - 600px) 0 calc(50vw - 600px);
  }
  .goverment-container .goverment-item:nth-child(odd){
    width: 590px;
  }
  .goverment-container .goverment-item:nth-child(even){
    width: 590px;
  }
  .standard-item{
    width:230px;
  }
  .new-img{
    height: 295px;
  }
  ::v-deep .el-carousel__container {
    height: 295px;
  }
  .image-container{
    height: 295px;
    width: 590px;
  }
  .sub-menu{
    height: 40px;
    margin-bottom: 10px;
  }
  .news{
    line-height: 48px;
  }
}
</style>
