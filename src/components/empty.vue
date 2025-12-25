<template>
  <div class="window">
    <div style="width:50vw;height: 100vh;">
      <div style="position: relative;margin:0 40px;width:calc(50vw - 80px); height:fit-content;display: flex;justify-content: center;align-items: center;background-color: #1f2c3f;border-radius: 32px;">
        <video autoplay muted loop style="width:calc(50vw - 80px);margin:auto;opacity: 0.5;">
          <source src="@/assets/images/login_video1.mp4" type="video/mp4">
          Your browser does not support the video tag.
        </video>
        <img src="@/assets/images/zhezhao.png" style="position: absolute;top: 0;left: 0;width: calc(50vw - 80px);height: 100%;" alt="">
      </div>
    </div>
    <div style="width:50vw;height: 100vh;display: flex;justify-content: center;align-items: center;">
      <KeepAlive ><router-view /></KeepAlive>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginRegister',
  return: {
  }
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
.window{
  width:100vw;
  height:100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>