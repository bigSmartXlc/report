<template>
  <div class="menu-container">
    <div class="logo-container">
      <div style="display: flex;justify-content: start;align-items: center;cursor: pointer;" @click="navigateToTarget('/database')">
        <img src="@/assets/images/index_logo@2x.png" class="logo" />
        <div class="logo-title">
          长江水产品溯源数据库
          <div>Yangtze River aquatic products Traceability Database</div>
        </div>
      </div>
      <!-- <div v-if="isLoggedIn==0">
        <el-button class="login" @click="navigateToTarget('/login')">登陆账号</el-button>
       
        <el-button class="register" @click="navigateToTarget('/register')">立即注册</el-button>
        
      </div> -->
      <!-- <div v-else style="display: flex;align-items: center;">
        <div style="position:relative;cursor: pointer;" @click="navigateToTarget('/database/history')">
          <div class="avatar_container"></div>
          <img class="avatar" src="@/assets/images/icon_record.png" />
        </div>
        <div style="position:relative;cursor: pointer;">
          <div class="avatar_container"></div>
          <img class="avatar" src="@/assets/images/icon_user.png" />
          <div class="card-animation" @mouseenter="handleMouseEnter" @mouseleave="handleMouseOut">
            <img src="@/assets/images/icon_user.png" width="20" style="margin-left: 10px;" />
            <div v-show="isHovering" @click="logout" style="margin-left: 10px;white-space: nowrap;">退出登陆</div>
          </div>
        </div>
        <div style="display: inline-block;width: 110px;"><span v-show="!isHovering">{{ userInfo?userInfo.name:'' }}</span></div>
      </div> -->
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
      router
    >
      <el-menu-item v-for="item in menus" :index="item.path" :key="item.id">
        <span>{{ item.name }}</span>
        <div v-if="item.path == activeIndex" class="underline"></div>
      </el-menu-item>
    </el-menu>
    </div>
  </div>
  <div>
    <KeepAlive><router-view :key="key" /></KeepAlive>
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
import { ref, onMounted, watch } from 'vue';
import { getDatabaseMenu } from '@/api/reports'
import { useRoute,useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';

export default {
  name: 'App',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const currentPath = ref('')
    const key = () => {
      return route.path + Math.random();
    }

    const activeIndex = ref('/database')
    activeIndex.value = route.path
    let menus = ref([]) 
    let footermenus = ref([]) 

    const userStore = useUserStore()
    const isLoggedIn = ref(0)
    isLoggedIn.value = localStorage.getItem('isLoggedIn')
    const userInfo = ref({})
    userInfo.value = JSON.parse(localStorage.getItem('userInfo'))
    const isHovering = ref(false)

    async function databaseMenuList(){
      menus.value = []
      let summary = await getDatabaseMenu()
      menus.value = summary.data
    }

    const handleSelect = (key, keyPath, index) => {
      activeIndex.value = key
      currentPath.value = keyPath[0]
    }

    function navigateToTarget(target) {
      router.push({ path: target });
    }
    
    function handleMouseEnter(){
      setTimeout(()=>{
        isHovering.value = true
      },400)
    }
    
    function handleMouseOut(){
      isHovering.value = false
    }
    
    function logout(){
      userStore.logout()
      window.open(router.resolve({ path: '/database' }).href, '_self');
    }

    watch(
      () => route.path,
      (newVal, oldVal) => {
        if(newVal!=oldVal){
          activeIndex.value = newVal
        }
      },
    );

    onMounted(() => {
      databaseMenuList()
    });
 
    return {
      menus,
      activeIndex,
      handleSelect,
      footermenus,
      currentPath,
      key,
      navigateToTarget,
      isLoggedIn,
      isHovering,
      handleMouseEnter,
      handleMouseOut,
      logout,
      userInfo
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
.avatar_container{
  width: 40px;
  height: 40px;
  background-color: #F0F2F5;
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 8px;
  color: #333333;
}
.card-animation {
  width: 40px;
  height: 40px;
  background-color: #F0F2F5;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 20px;
  transition: width 0.5s, transform 0.5s;
  display: flex;
  align-items: center;
}
.card-animation:hover {
  width: 130px;
}
.avatar{
  width:20px;
  height:21px;
  position: absolute;
  top: 10px;
  left: 10px;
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
.logo-container{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 calc(50vw - 600px);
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
.el-menu-bar{
  padding: 0 calc(50vw - 600px);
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
  padding: 0 calc(50vw - 600px);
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
.logout{
  width: 120px;
  height: 46px;
  background: #FFFFFF;
  box-shadow: 0px 10px 20px 0px rgba(0,0,0,0.2);
  border-radius: 4px;
  font-size: 16px;
  color: #333333;
  line-height: 46px;
  text-align: center;
  position: absolute;
  z-index: 99999;
  right: 0;
  cursor: pointer;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .top-menu-title{
    padding: 0 calc(50vw - 600px);
  }
  .footer{
    padding: 0 calc(50vw - 600px);
  }
  .el-menu-bar{
    padding: 0 calc(50vw - 600px);
  }
}
</style>