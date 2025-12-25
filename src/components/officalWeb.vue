<template>
  <div class="menu-container">
    <div class="nav-top">
      <div><div class="calendar">{{ formattedDate }}</div></div>
      <div>
        <div class="wechat">官方微信
          <img src="@/assets/images/erweima.png" width="115" />
        </div>
        <!-- 
        <div class="border-1"></div>
        <div class="weibo">官方微博</div><div class="border-1"></div>
        <div class="share">分享</div><div class="border-1"></div>
        <div class="">无障碍浏览</div>
        -->
      </div>
    </div>
    <div class="logo-container">
      <div style="display: flex;justify-content: start;align-items: center;cursor: pointer;" @click="navigateToTarget('/home')">
        <img src="@/assets/images/index_logo@2x.png" class="logo" />
        <div class="logo-title">
          长江流域水产品查证溯源平台
          <div>Yangtze River Basin aquatic product verification and traceability data platform</div>
        </div>
      </div>
      <el-input v-model="kw" class="search_button" placeholder="关键词搜索" @keyup.enter="searchKeyword">
        <template #append>
          <el-button @click="searchKeyword" class="icon-search-button" style="height:100%;background-color: #3171AE;border-radius: inherit;display:flex;">
            <img src="@/assets/images/index_icon_search.png" style="height: 100%" />
          </el-button>
        </template>
      </el-input>
    </div>
    <div class="el-menu-bar">
      <el-menu
      :default-active="activeIndex"
      mode="horizontal"
      :ellipsis="false"
      text-color="#FFFFFF"
      active-text-color="#FFFFFF"
      background-color="linear-gradient(to bottom, #3F71B8, #004B96)"
      @select="handleSelect"
    >
      <el-menu-item v-for="item in menus" :index="item.path" :key="item.id"  @click="navigateToTarget(item.path)">
        <span>{{ item.name }}</span>
        <div v-if="item.path == activeIndex" class="underline"></div>
      </el-menu-item>
    </el-menu>
    </div>
  </div>
  <div>
    <KeepAlive include="首页,平台介绍"><router-view :key="key" /></KeepAlive>
  </div>
  <div class="footer-container">
    <div class="footer">
      <div><img src="@/assets/images/index_logo@2x.png" width="115"/></div>
      <div class="footer-menu">
        <div style="width: 350px;">
          <div style="font-size: 18px;font-weight: bold;color: #363C41;">中国科学院水生生物研究所</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
          <div class="footer-item"><img src="@/assets/images/index_icon_phone.png" />027-68780839</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
          <div class="footer-item"><img src="@/assets/images/index_icon_address.png" />武汉市武昌东湖南路7号</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
        </div>
        <div style="width: 350px;">
          <div style="font-size: 18px;font-weight: bold;color: #363C41;">中国质量检验检测科学研究院</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
          <div class="footer-item"><img src="@/assets/images/index_icon_phone.png" />010-53897114    传真：010-53897676</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
          <div class="footer-item"><img src="@/assets/images/index_icon_address.png" />北京市亦庄经济技术开发区荣华南路11号</div>
          <div style="width: 100%;height: 0px;border-top: 1px solid #E1EAF2;margin: 9px 0;"></div>
        </div>
      </div>
      <div class="offical-account">
        <img src="@/assets/images/erweima.png" width="115" />
      </div>
    </div>
    <div class="copyright">
      Copyright 2009 © 中国科学院水生生物研究所 All Rights Reserved
      鄂ICP备050003091号-1 鄂公网安备42010602002652号     版权所有：中国质量检验检测科学研究院
    </div>
  </div>
</template>

<script>
import { ref, onMounted,watch } from 'vue';
import { Search,ArrowRight } from '@element-plus/icons-vue';
import { getMenuList,getNewsDetail } from '@/api/reports'
import { useRoute,useRouter } from 'vue-router';

export default {
  name: 'App',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const currentPath = ref('')
    const currentPathName = ref('首页')
    const menuName = ref({})
    const key = () => {
      return route.path + Math.random();
    }

    const formattedDate = ref('');
    const activeIndex = ref('/')
    activeIndex.value = route.path
    let menus = ref([]) 
    let footermenus = ref([]) 

    async function menuList(){
      menus.value = []
      let summary = await getMenuList()
      let name = ''
      summary.data.forEach(item=>{
        let router_item = {}
        if(item.type==0){
          router_item = { path: '/home', name: item.name}
        }else if(item.type==2){
          router_item = { path: '/aboutus', name: item.name}
        }else if(item.type==3){
          router_item = { path: '/database', name: item.name}
        }else{
          router_item = { path: '/menu/'+item.id, name: item.name}
        }
        if(route.path == router_item.path)
          name = item.name
        if(item.id==route.params.id)
          name = item.name

        item.path = router_item.path
        menus.value.push(item)
        menuName.value[item.path] = item.name

        localStorage.setItem('menuList',JSON.stringify(menus.value))
      })

      currentPath.value = route.path
      activeIndex.value = route.path
      currentPathName.value = name
    }

    const getCurrentFormattedDate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1，并确保是两位数
      const day = String(date.getDate()).padStart(2, '0'); // 确保日期是两位数
      const daysOfWeek = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      const weekDay = daysOfWeek[date.getDay()];
 
      formattedDate.value = `${year}年${month}月${day}日 ${weekDay}`;
    };

    const handleSelect = (key, keyPath, index) => {
      if( keyPath[0] != '/database'){
        activeIndex.value = key
        currentPath.value = keyPath[0]
        currentPathName.value = menuName.value[key]
      }
    }

    const kw = ref('')
    function searchKeyword(){
      router.replace({
        path: '/menu/0',
        query: { keyword: kw.value }
      },{ replace: true })
    }

    function navigateToTarget(target) {
      if(target=='/database'){
        window.open(router.resolve({ path: target }).href, '_blank');
      }else{
        router.push({ path: target });
      }
    }

    async function getDetail(){
      let summary = await getNewsDetail(route.params.id)
      activeIndex.value = '/menu/'+summary.data.navId
    }

    onMounted(() => {
      getCurrentFormattedDate();
      menuList();
      if(route.path.indexOf('/view')!==-1){
        getDetail()
      }
    });

    watch(
      () => route.path,
      (newVal, oldVal) => {
        if(newVal!=oldVal){
          for(let path in menuName.value){
            if(currentPathName == menuName.value[path]){
              activeIndex.value = newVal
            }
          }
        }
      },
    );
 
    return {
      formattedDate,
      Search,
      ArrowRight,
      menus,
      activeIndex,
      handleSelect,
      footermenus,
      currentPath,
      currentPathName,
      key,
      kw,
      searchKeyword,
      navigateToTarget
    };
  },
};
</script>
 
<style>
body{
  font-family:'Microsoft YaHei', '微软雅黑', sans-serif;
  font-size: 16px;
  font-weight: 400;
  margin: 0 !important;;
  background-color: #f8f8f8;
}
.el-input__inner::placeholder { /* 所有浏览器 */
  font-family:'Microsoft YaHei', '微软雅黑', sans-serif;
  color: #D4D4D4;
}
.logo-title{
  color:#333333;
  font-size: 27px;
}
.logo-title div{
  color:#999999;
  font-size: 12px;
  margin-top: 6px;
}
.nav-top {
  height: 40px;
  color:#004B96;
  display: flex;
  justify-content: space-between;
  padding: 0 calc(50vw - 700px);
  font-size: 12px;
  background-color: #FFFFFF;
}
.nav-top div{
  display: flex;
  align-items: center;
}
.calendar:before{
  width: 15px;
  height: 15px;
  margin-right:7px;
  background-image: url(@/assets/images/index_icon_calendar.png);
  background-size: contain;
  background-position: center; /* 背景图片居中 */
  background-repeat: no-repeat; /* 背景图片不重复 */
  content: "";
}
.wechat{
  position: relative;
  cursor: pointer;
}
.wechat img{
  display: none;
  position:absolute;
  top:20px;
  right:-10px;
  z-index: 99;
}
.wechat:hover img{
  display: block;
}
.wechat:before{
  width: 19px;
  height: 15px;
  margin-right:8px;
  background-image: url(@/assets/images/index_icon_wechat.png);
  background-size: contain;
  background-position: center; /* 背景图片居中 */
  background-repeat: no-repeat; /* 背景图片不重复 */
  content: "";
}
.weibo:before{
  width: 19px;
  height: 16px;
  margin-right:4px;
  background-image: url(@/assets/images/index_icon_weibo.png);
  background-size: contain;
  background-position: center; /* 背景图片居中 */
  background-repeat: no-repeat; /* 背景图片不重复 */
  content: "";
}
.share:before{
  width: 16px;
  height: 15px;
  margin-right:8px;
  background-image: url(@/assets/images/index_icon_share.png);
  background-size: contain;
  background-position: center; /* 背景图片居中 */
  background-repeat: no-repeat; /* 背景图片不重复 */
  content: "";
}
.border-1{
  width: 1px;
  height: 14px;
  background-color: #004B96;
  margin:13px;
}
.logo-container{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 calc(50vw - 700px);
  background-image: url(@/assets/images/index_bg_top.png);
  height: 130px;
}
.logo{
  width: 85px;
  height:100%;
  margin-right:22px;
}
.company_name{
  height:58px;
}
.search_button{
  width:200px;
  height:30px;
}
.el-menu-bar{
  padding: 0 calc(50vw - 700px);
  background: linear-gradient(to bottom, #3F71B8, #004B96);
  height: 53px;
}
.underline{
  width: 16px;
  height: 2px;
  background-color: #ffffff;
  position: absolute;
  bottom: 8px;
}
.footer-container{
  background-image: url(@/assets/images/index_bg_btm300.png);
  background-size: cover;
}

.footer{
  height: 260px;
  padding: 0 calc(50vw - 700px);
  display: flex;
  align-items: center;
}
.footer-menu{
  display: flex;
  justify-content: space-around;
  width: 100%;
}
.footer .offical-account img{
  width: 115px;
  height: 115px;
}
.copyright{
  display: flex;
  justify-content: center;
  align-items: center;
  color:#6C7786;
  font-size:14px;
  height:40px;
}
.footer-item{
  color: #758FA8;
  display: flex;
  justify-content: start;
  align-items: center;
}
.footer-item img{
  margin-right: 24px;
}
.el-menu--horizontal.el-menu{
  height: 100%;
  border-bottom: none !important;
  background: linear-gradient(to bottom, #3F71B8, #004B96);
  display: flex;
  justify-content: space-between;
}
.el-menu--horizontal>.el-menu-item{
  border-bottom: none !important;
}
.el-menu--horizontal>.el-menu-item.is-active{
  font-weight: bold;
  background: linear-gradient(to bottom, #3F71B8, #004B96) !important;
}
.el-menu-item:hover,.el-submenu__title:hover {
  background-color: transparent !important; /* 假设你想要移除背景色变化 */
}
.el-button.register{
  width: 110px;
  height: 40px;
  background: #3564A8;
  border-radius: 4px;
  font-size: 14px;
  color: #FFFFFF;
  margin-left: 4px;
}
.el-button.login{
  width: 110px;
  height: 40px;
  background: #F4F7FF;
  border-radius: 4px;
  border: 1px solid #3564A8;
  color: #3564A8;
}
@media (max-width: 1920px) {
  .nav-top{
    padding: 0 calc(50vw - 600px);
  }
  .el-menu-bar,.footer,.logo-container{
    padding: 0 calc(50vw - 600px);
  }
}
</style>
