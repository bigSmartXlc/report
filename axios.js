import axios from 'axios'
import { ref } from 'vue';
import { ElMessage,ElLoading } from 'element-plus';
import router from '@/route';
  
const openFullScreen = () => {
  let countdown = 3
  const loading = ElLoading.service({
    lock: true,
    text: '未授权，请登录，即将跳转登陆页面。',
    background: 'rgba(0, 0, 0, 0.7)',
  })
  setTimeout(() => {
    loading.close()
    router.push({ path: '/login' });
  }, 3000)
}
const open = () => {
  openFullScreen()
}

// 创建一个 Axios 实例
const axiosInstance = axios.create({
  baseURL: window.APP_CONFIG.apiUrl, // 替换为你的 API 基础 URL
  timeout: 10000, // 请求超时时间
  headers: { 'Content-Type': 'application/json' }
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，比如添加认证令牌
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers['token'] = `${token}`;
    }
    if (config.data instanceof FormData) {
      // 对于 FormData 实例，通常不需要更改 Content-Type
      // 因为 Axios 会自动设置正确的 Content-Type
      // 如果你确实需要更改（尽管不推荐），可以在这里做，但通常不需要
      config.headers['Content-Type'] = 'multipart/form-data'
    }
    return config;
  },
  error => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  response => {
    if (response.data.errorCode) {
      ElMessage.error(response.data.message)
    }
    // 对响应数据做点什么
    return response.data;
  },
  error => {
    // 对响应错误做点什么，比如统一处理错误状态码
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // 未授权，重定向到登录页面
          //ElMessage.error('未授权，请登录')
          open()
          
          break;
        case 403:
          // 禁止访问
          ElMessage.error('禁止访问')
          break;
        case 404:
          // 资源未找到
          ElMessage.error('资源未找到')
          break;
        // 其他错误处理
        default:
          ElMessage.error('请求失败:'+ error.response.data.message)
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
