import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TransparentView from '../views/TransparentView.vue'
import NewsDetailView from '../views/NewsDetailView.vue'
import DirectionDetailView from '../views/DirectionDetailView.vue'
import CompactView from '../views/CompactView.vue'
import ClassicView from '../views/ClassicView.vue'
import RedesignView from '../views/RedesignView.vue'
import RedesignDirectionDetailView from '../views/RedesignDirectionDetailView.vue'
import StudioView from '../views/StudioView.vue'
import StudioGmssbView from '../views/StudioGmssbView.vue'
import StudioCatalogView from '../views/StudioCatalogView.vue'
import StudioProductView from '../views/StudioProductView.vue'
import StudioNewsDetailView from '../views/StudioNewsDetailView.vue'
import StudioPrivacyView from '../views/StudioPrivacyView.vue'
import StudioConsentView from '../views/StudioConsentView.vue'
import V3View from '../views/V3View.vue'
import CommerceView from '../views/CommerceView.vue'
import PrivacyPolicyView from '../views/PrivacyPolicyView.vue'
import ConsentView from '../views/ConsentView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: ClassicView,
    alias: ['/classic', '/variant-3', '/standard', '/classic-header']
  },
  {
    path: '/redesign',
    name: 'redesign',
    component: RedesignView,
    alias: ['/v2']
  },
  {
    path: '/redesign/directions/:id',
    name: 'redesign-direction-detail',
    component: RedesignDirectionDetailView
  },
  {
    path: '/studio',
    name: 'studio',
    component: StudioView,
    alias: ['/lab', '/constructor']
  },
  {
    path: '/studio/catalog',
    name: 'studio-catalog',
    component: StudioCatalogView
  },
  {
    path: '/studio/catalog/:id',
    name: 'studio-product-detail',
    component: StudioProductView
  },
  {
    path: '/studio/directions/:id',
    name: 'studio-direction-detail',
    component: StudioGmssbView
  },
  {
    path: '/studio/news/:id',
    name: 'studio-news-detail',
    component: StudioNewsDetailView
  },
  {
    path: '/studio/privacy',
    name: 'studio-privacy',
    component: StudioPrivacyView
  },
  {
    path: '/studio/consent',
    name: 'studio-consent',
    component: StudioConsentView
  },
  {
    path: '/v3',
    name: 'v3',
    component: V3View
  },
  {
    path: '/commerce',
    name: 'commerce',
    component: CommerceView,
    alias: ['/market', '/catalog-home']
  },
  {
    path: '/compact',
    name: 'compact',
    component: CompactView,
    alias: ['/half-hero', '/compact-hero', '/variant-2']
  },
  {
    path: '/transparent',
    name: 'transparent',
    component: TransparentView,
    alias: ['/transparent-header', '/default']
  },
  {
    path: '/directions/:id',
    name: 'direction-detail',
    component: DirectionDetailView
  },
  {
    path: '/news/:id',
    name: 'news-detail',
    component: NewsDetailView
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyPolicyView,
    alias: ['/policy', '/privacy-policy']
  },
  {
    path: '/consent',
    name: 'consent',
    component: ConsentView,
    alias: ['/agreement', '/personal-data', '/soglasie']
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

export default router
