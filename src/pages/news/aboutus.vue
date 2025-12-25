<template>
  <div class="top-menu-title">
    平台介绍<span>/ Platform Introduction</span>
  </div>
  <div class="content">
    <div class="breadcrumb">
      当前位置：
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>平台介绍</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="new-detail">
      <div class="left-menu">
        <div class="leftmenu-container">
          <div class="menu-title">
            <img src="@/assets/images/intro_icon_logo.png" width="40" style="margin: 15px;" />
            平台介绍
          </div>
          <el-anchor direction="vertical" type="default" :offset="50">
            <el-anchor-link href="#section-1" title="平台介绍" class="menu-item">
              <img src="@/assets/images/intro_icon_brief.png" />
              <span>平台介绍</span>
            </el-anchor-link>
            <el-anchor-link href="#section-2" title="服务介绍" class="menu-item">
              <img src="@/assets/images/intro_icon_service.png" />
              <span>服务介绍</span>
            </el-anchor-link>
            <el-anchor-link href="#section-3" title="应用领域" class="menu-item">
              <img src="@/assets/images/intro_icon_area.png" />
              <span>应用领域</span>
            </el-anchor-link>
          </el-anchor>
        </div>
      </div>
      <div class="right_container">
        <div id="section-1">
          <img src="@/assets/images/intro_bg_plam.png" style="margin-bottom: 46px;" width="100%" />
          <div class="title-style">长江流域水产品查证溯源平台</div>
          <div class="title-en-style">Yangtze River Basin aquatic product verification and traceability data platform
          </div>
          <div style="color: #333333;padding:0 15px;text-align: left;text-indent: 2em;">
            <p>
              长江流域水产品查证溯源平台是我国首个面向长江生态保护的智能化执法支撑系统。于2022年由中国检验检疫科学研究院牵头，联合中国科学院水生生物研究所、中国水产科学研究院长江所、渔业研究中心、东海所、上海大学、中国农科院质量标准研究所、中国网络安全审查认证和市场监管大数据中心、江苏省产品质量监督检验研究院、青岛海关技术中心等10家国家级科研与监管机构共同发起建设，纳入国家重点研发计划“国家质量基础设施体系”(NQI)专项。
            </p>
            <p>
              平台针对“长江十年禁渔”执法中“非法捕捞渔获物现场识别难、养殖与野生水产品甄别难、来源追溯难”三大痛点，集成表型AI识别、脂质/氨基酸/代谢组学、耳石微化学、稳定同位素、DNA条形码、环境eDNA等多维度溯源技术，构建起“现场快检—实验室确证—地理溯源—数据研判”全链条技术体系。
            </p>
            <p>
              平台以在线数据库、智慧评估模型和可视化追溯系统为核心，向长江流域省级市场监管部门实时开放数据接口，为一线执法提供“物种身份、是否野生、捕捞水域”一键式判定服务，显著提升“长江禁捕打非断链”专项行动的科学性、精准性与时效性，成为守护长江生态安全的重要科技屏障。
            </p>
          </div>
          <div class="duty">
            <div class="list-item">
              <img src="@/assets/images/intro_icon_duty.png" width="95" />
              <div style="text-align:left;">
                <div style="color: #ffffff;font-size: 20px;margin-bottom: 10px;">使命与职责</div>
                <div style="color: #ffffff;">推动淡水渔业的发展<br />提高水产品的产量和质量</div>
              </div>
            </div>
            <div style="width: 1px;height: 80px;background: #FFFFFF;opacity: 0.3;"></div>
            <div class="list-item">
              <img src="@/assets/images/intro_icon_wish.png" />
              <div style="text-align:left;">
                <div style="color: #ffffff;font-size: 20px;margin-bottom: 10px;">平台愿景</div>
                <div style="color: #ffffff;">成为国际领先的水产品研究平台<br />推动水生态系统的绿色发展</div>
              </div>
            </div>
          </div>
        </div>
        <div id="section-2" class="service">
          <div class="title-style">我们提供的服务</div>
          <div class="title-en-style" style="font-size:18px;color:#004B96;">Our Service</div>
          <div class="list">
            <div v-for="item in services" class="list-item">
              <img v-lazy="bindImg(item.imgUrl)" />
              <div>
                <div class="title-en-style">{{ item.title }}</div>
                <!-- <div class="subtitle-en-style">{{item.enTitel}}</div> -->
              </div>
            </div>
          </div>
        </div>
        <div id="section-3" class="application" style="margin-top: 56px;">
          <div class="title-style">应用行业领域</div>
          <div class="title-en-style">Application industry field</div>
          <div class="list">
            <div v-for="item in applications" class="list-item">
              <img v-lazy="bindImg(item.imgUrl)" />
              <div style="color: #3564A8;font-size: 20px;">{{ item.title }}</div>
              <div class="dash"></div>
              <div class="subtitle-style" style="margin: 0 10px;">{{ item.enTitel }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { ref, onMounted, onUnmounted } from "vue";

export default {
  setup() {
    const services = [
      { title: '全面数据查询', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service1.png' },
      { title: '便捷数据下载', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service2.png' },
      { title: '政策法规速览', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service3.png' },
      { title: '行业标准展示', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service4.png' },
      { title: '科研动态聚焦', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service5.png' },
      { title: '科普知识普及', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service6.png' },
      { title: '机构风采展示', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service7.png' },
      { title: '产品溯源查询', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service8.png' },
      { title: '科研样本追踪', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service9.png' },
      { title: '问题反馈渠道', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service10.png' },
      { title: '水产品地理溯源', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service11.png' },
      { title: '数据实时上传与预警', enTitel: 'Information Sharing', imgUrl: 'intro_icon_service12.png' },
    ]

    const applications = [
      { title: '科研教育领域', enTitel: '为相关科研项目提供了丰富的数据和先进的技术手段', imgUrl: 'intro_icon_area1.png' },
      { title: '渔业水产行业', enTitel: '通过实现对水产品从养殖、加工到流通各主要环节的质量安全跟踪和追溯，确保上市的水产品都可查', imgUrl: 'intro_icon_area2.png' },
      { title: '生态环境保护领域', enTitel: '促进渔业资源的可持续利用和加强生态环境监测与保护，提升公众环保意识，并推动技术创新与产业升级', imgUrl: 'intro_icon_area3.png' },
      { title: '政府监管部门', enTitel: '实现全过程的信息化追溯，使监管部门能够快速准确地获取水产品的相关信息', imgUrl: 'intro_icon_area4.png' },
      { title: '食品药品行业', enTitel: '平台为整个食品药品行业提供了一个可借鉴的追溯体系模板', imgUrl: 'intro_icon_area5.png' },
      { title: '食品安全监测领域', enTitel: '消费者能够查询到所需的水产品信息。提升消费者对水产品市场的信任度', imgUrl: 'intro_icon_area6.png' },
    ]

    function bindImg(url) {
      return new URL(`/src/assets/images/${url}`, import.meta.url).href
    }

    return {
      services,
      applications,
      bindImg
    };
  },
}
</script>

<style>
.top-menu-title {
  height: 280px;
  background-image: url(@/assets/images/ptjs_bg.png);
  background-repeat: no-repeat;
  background-size: contain;
  color: #FFFFFF;
  font-size: 30px;
  line-height: 280px;
  padding: 0 calc(50vw - 700px);
}

.top-menu-title span {
  font-size: 16px;
  margin-left: 19px;
}

.breadcrumb {
  height: 40px;
  display: flex;
  justify-content: start;
  align-items: center;
  font-size: 14px;
  color: #6C7786;
}

.el-breadcrumb__inner a,
.el-breadcrumb__inner.is-link {
  color: #6C7786;
  font-weight: Regular;
}

.content {
  padding: 0 calc(50vw - 700px);
  background: #f8f8f8;
}

.right_container {
  width: 1350px;
  padding: 50px 25px;
  text-align: center;
  background-color: #FFFFFF;
  margin-bottom: 20px;
}

.duty {
  background-image: url(@/assets/images/intro_bg_duty.png);
  background-size: cover;
  width: 100%;
  height: 142px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  margin: 40px 0;
  border-radius: 10px;
}

.duty img {
  margin-right: 14px;
}

.title-style {
  font-size: 30px;
  color: #3564A8;
  margin-bottom: 14px;
}

.title-en-style {
  font-size: 18px;
  color: #3564A8;
  margin-bottom: 33px;
}

.subtitle-style {
  font-size: 14px;
  color: #837F79;
}

.subtitle-en-style {
  font-size: 12px;
  color: #B1B1B1;
}

.dash {
  width: 15px;
  height: 2px;
  background: #3564A8;
  border-radius: 1px;
  margin: 14px auto;
}

.about .list,
.service .list,
.application .list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.service img {
  width: 70px;
  height: 70px;
  margin: 25px 8px 25px 23px;
}

.service .list {
  margin-top: 40px;
}

.service .list .list-item {
  width: 32%;
  height: 120px;
  border-radius: 10px;
  border: 1px solid #DDDDDD;
  display: flex;
  justify-content: start;
  align-items: center;
  margin-bottom: 19px;
}

.service .list .list-item:hover {
  color: #004B96;
  cursor: pointer;
  background-image: url(@/assets/images/intro_bg_service_sel.png);
  background-size: cover;
}

.service .title-en-style {
  margin-bottom: 2px;
  color: #333333;
}

.service .list .list-item:hover .title-en-style {
  color: #004B96;
}

.application img {
  width: 100%;
  margin-bottom: 36px;
}

.application .list .list-item {
  width: 258px;
  height: 330px;
  border: 1px solid #DDDDDD;
  margin-bottom: 19px;
  cursor: pointer;
}

.duty .list-item {
  display: flex;
  justify-content: start;
  align-items: center;
}

.leftmenu-container {
  background: #FFFFFF;
  width: 260px;
}

.menu-title {
  background-image: url(@/assets/images/intro_bg_nav.png);
  height: 70px;
  display: flex;
  justify-content: start;
  align-items: center;
  margin-bottom: 20px;
}

.el-anchor.el-anchor--vertical .el-anchor__marker {
  background-image: url(@/assets/images/intro_bg_sel.png);
  width: 100%;
  height: 50px;
  background-color: transparent;
}

.el-anchor .el-anchor__list .el-anchor__item a {
  height: 50px;
  cursor: pointer;
  display: flex;
  justify-content: start;
  align-items: center;
  color: #333333;
  font-size: 16px;
  padding: 0;
}

.el-anchor .el-anchor__list .el-anchor__item a img {
  margin: 26px 28px 26px 12px;
}

.new-detail {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.left-menu {
  width: 260px;
  position: sticky;
  top: 0;
  height: max-content;
  margin-right: 20px
}

.left-menu .menu-title {
  font-size: 20px;
  color: #FFFFFE;
  font-weight: bold;
}

.left-menu video {
  width: 260px;
  height: 150px;
}

::v-deep .el-breadcrumb__inner a,
.el-breadcrumb__inner.is-link {
  font-weight: 400;
}

@media (max-width: 1920px) {

  /* 你可以根据需要调整这个断点 */
  .top-menu-title,
  .content {
    padding: 0 calc(50vw - 600px);
  }

  .right_container {
    width: 1150px;
  }
}
</style>