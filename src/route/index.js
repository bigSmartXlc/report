import { createWebHistory, createRouter } from "vue-router";

const routes = [
  {
    path: '/',
    redirect: '/home' // 默认重定向到第一个首页
  },
  {
    path: '/:catchAll(.*)', // 通配符路由，匹配所有未定义的路由
    name: 'NotFound',
  },
  {
    path: '/',
    name: '门户首页',
    component: () => import('../components/officalWeb.vue'),
    // 可以添加子路由
    children: [
      {
        path: '/home',
        name: '首页',
        component: () => import('../pages/home/HomePage.vue')  // 首页组件
      },
      
      {
        path: '/aboutus',
        name: '平台介绍',
        component: () => import('../pages/news/aboutus.vue')  // 首页组件
      },
      {
        path: '/view/:id',
        name: '文章详情',
        params:{
          type: 'view'
        },
        component: () => import('../pages/news/detail.vue')  // 首页组件
      },
      {
        path: '/menu/:id',
        name: '列表',
        params:{
          type: 'list'
        },
        component: () => import('../pages/news/list.vue')  // 首页组件
      }
    ]
  },
  {
    path: '/database',
    name: '数据库页',
    component: () => import('../components/databaseHome.vue'),
    // 可以添加子路由
    children: [
      {
        path: '/database',
        name: '数据库首页',
        component: () => import('../pages/database/home.vue')  // 首页组件
      },
      {
        path: '/database/list',
        name: '数据库列表',
        component: () => import('../pages/database/list.vue')  // 首页组件
      },
      {
        path: '/database/list/fa',
        name: '数据库查询结果',
        component: () => import('../pages/database/list_fa.vue')  // 首页组件
      },
      {
        path: '/database/form/3',
        name: '数据库上传',
        component: () => import('../pages/database/upload.vue')  // 首页组件
      },
      {
        path: '/database/form/5',
        name: '物种溯源',
        component: () => import('../pages/database/upload_sp.vue')  // 首页组件
      },
      {
        path: '/database/bi',
        name: '可视化分析',
        component: () => import('../pages/database/bi.vue')  // 首页组件
      },
      {
        path: '/database/history',
        name: '上传记录',
        component: () => import('../pages/database/history.vue')  // 首页组件
      },
    ]
  },
  {
    path: '/auth',
    name: '权限',
    component: () => import('../components/empty.vue'),
    // 可以添加子路由
    children: [
      {
        path: '/login',
        name: '登陆',
        component: () => import('../pages/database/login.vue')  // 首页组件
      },
      {
        path: '/register',
        name: '注册',
        component: () => import('../pages/database/register.vue')  // 首页组件
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(), // 路由类型
  routes // short for `routes: routes`
})

export function addDynamicRoutes(newRoutes) {
  newRoutes.forEach(route => {
    router.addRoute(route);
  });
}

router.beforeEach((to, from, next) => {
  if (to.name === 'NotFound') {
    // 重定向到首页或其他页面
    next('/home'); // 或者 next({ name: 'Home' });
  } else {
    next();
  }
});


export default router