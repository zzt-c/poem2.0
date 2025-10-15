import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('@/views/Home.vue')
    },
    {
        path: '/create',
        name: 'Create',
        component: () => import('@/views/CreatePoem.vue')
    },
    {
        path: '/learn',
        name: 'Learn',
        component: () => import('@/views/Learn.vue')
    },
    {
        path: '/community',
        name: 'Community',
        component: () => import('@/views/Community.vue')
    },
    {
        path: '/analysis',
        name: 'Analysis',
        component: () => import('@/views/Analysis.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router