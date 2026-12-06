import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useAuthStore } from '@/stores/auth'

import { userRoutes } from './routes/user.routes'
import AdminUserService from '@/services/AdminUserService'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/admin/AdminLayout.vue'),
      meta: { requiresAuth: true, adminOnly: true },
      children: [
        {
          path: 'users',
          name: 'admin-users',
          component: () => import('../views/admin/UserListView.vue'),
          props: (route) => ({
            page: parseInt((route.query.page?.toString()) || '1'),
          }),
        },
        
        {
          path: 'users/:id',
          name: 'admin-user',
          component: () => import('../views/admin/UserLayout.vue'),
          beforeEnter: (to) => {
            const id = parseInt(to.params.id as string)
            const userStore = useUserStore()
            return AdminUserService.getUser(id).then((response) => {
              userStore.setCurrentUser(response.data)
            }).catch(()=>{
              return { name: 'admin-users' }
            })
          },
          children: [
            {
              path: '',
              name: 'admin-user-info',
              component: () => import('../views/admin/UserInfoView.vue'),
            },
            {
              path: 'level',
              name: 'admin-user-level',
              component: () => import('../views/admin/UserLevelView.vue'),
            },
            {
              path: 'edit',
              name: 'admin-user-edit',
              component: () => import('../views/admin/UserEditView.vue'),
            },
          ],
        },
        {
          path: 'levels',
          name: 'admin-levels',
          component: () => import('../views/admin/LevelListView.vue'),
        },
        {
          path: 'levels/:id',
          name: 'admin-level',
          component: () => import('../views/admin/LevelDetailView.vue'),
        },
        {
          path: 'levels/:id/edit',
          name: 'admin-level-edit',
          component: () => import('../views/admin/LevelEditView.vue'),
        },
        {
          path: 'questions',
          name: 'admin-questions',
          component: () => import('../views/admin/QuestionListView.vue'),
        },
      ],
    },
    {
      path: '/exam',
      name: 'exam',
      component: () => import('../views/exam/ExamView.vue'),
      meta: { requiresAuth: true, userOnly: true },
    },
    {
      path: '/exam-result',
      name: 'exam-result',
      component: () => import('../views/exam/ExamResultView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/learning',
      name: 'learning',
      component: () => import('../views/eLearning/eLearningView.vue'),
      meta: { requiresAuth: true, userOnly: true },
    },

    ...userRoutes,
  ],
})

router.beforeEach((to) => {

  if(!to.meta.requiresAuth){
    return true
  }
  const authStore = useAuthStore()
  const currentUser = authStore.currentUser

  if (!authStore.isLoggedIn || !currentUser) {
    return { name: 'login' }
  }
  if (to.meta.adminOnly && !authStore.isAdmin) {
    return { name: 'user-profile', params: { id: currentUser.id } }
  }

  if(to.meta.userOnly && authStore.isAdmin){
    return {name:'admin-users'}
  }

  return true
})

export default router
