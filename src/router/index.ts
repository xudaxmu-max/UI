import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../modules/home/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/lab',
    name: 'Lab',
    component: () => import('../modules/lab/LabView.vue'),
    meta: { title: '实验室' }
  },
  {
    path: '/lab/projects',
    name: 'MyProjects',
    component: () => import('../modules/lab/MyProjects.vue'),
    meta: { title: '我的项目' }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../modules/blog/BlogView.vue'),
    meta: { title: '博客' }
  },
  {
    path: '/blog/:id',
    name: 'Post',
    component: () => import('../modules/blog/PostView.vue'),
    meta: { title: '文章详情' }
  },
  {
    path: '/cms/write',
    name: 'WritePost',
    component: () => import('../modules/cms/EditorView.vue'),
    meta: { title: '写文章' }
  },
  // 👇 关键是这里！确保路径 ../modules/user/ProfileView.vue 是对的 👇
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../modules/user/ProfileView.vue'),
    meta: { title: '个人中心' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router