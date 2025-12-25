import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/'),
    }
  },
  devServer: {
    host: '192.168.25.107', // 或者指定具体的内网IP地址
    port: 8002, // 你希望使用的端口号
    disableHostCheck: true, // 允许局域网访问
  },
  server: {
    https: false,
    open: true,
    cors: true,
    proxy: {
      '^/api': {
        target: 'http://192.168.25.107:8002', //目标源，目标服务器，真实请求地址
        changeOrigin: true, //支持跨域
        rewrite: (path) => path.replace(/^\/api/, ""), //重写真实路径,替换/api
      }
    }
  }
})
