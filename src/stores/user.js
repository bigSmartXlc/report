// src/stores/user.js
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    token: null, // 存储用户的 token
    userInfo: null, // 存储用户的详细信息
    isLoggedIn: 0 // 用户是否已登录
  }),
  actions: {
    login(userData) {
      // 这里可以添加登录逻辑，比如发送请求到后端
      // 假设登录成功，我们简单地设置一些状态
      this.token = userData.token;
      this.userInfo = userData.user; // 这里应该是从后端获取的用户数据
      this.isLoggedIn = 1;
      localStorage.setItem('authToken', this.token)
      localStorage.setItem('isLoggedIn', 1)
      localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
    },
    logout() {
      // 登出逻辑，重置状态
      console.log('退出登陆')
      this.token = null;
      this.userInfo = null;
      this.isLoggedIn = 0;
      localStorage.setItem('authToken', null)
      localStorage.setItem('isLoggedIn', 0)
      localStorage.setItem('userInfo', null)
    },
    // 其他与用户相关的操作...
  }
});