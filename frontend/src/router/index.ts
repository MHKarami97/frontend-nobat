import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { applyRouteSeo, type RouteSeoMeta } from '@/utils/seo';

declare module 'vue-router' {
  interface RouteMeta {
    guest?: boolean;
    requiresAuth?: boolean;
    role?: string;
    seo?: RouteSeoMeta;
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Public
    {
      path: '/',
      component: () => import('@/pages/LandingPage.vue'),
      meta: {
        seo: {
          title: 'دور‌گردون | سامانه هوشمند رزرو نوبت آنلاین و مدیریت زمان کسب‌وکارها',
          description:
            'دور‌گردون؛ پلتفرم رزرو نوبت آنلاین با تقویم شمسی و جلوگیری خودکار از تداخل نوبت‌ها. صفحه اختصاصی کسب‌وکار خود را بسازید و بدون تماس تلفنی نوبت بگیرید.',
        },
      },
    },
    {
      path: '/shops',
      component: () => import('@/pages/ShopsPage.vue'),
      meta: {
        seo: {
          title: 'فروشگاه‌ها و مراکز خدمات | دور‌گردون',
          description:
            'مشاهده و جستجوی فروشگاه‌ها، سالن‌ها، کلینیک‌ها و کسب‌وکارهای فعال در دور‌گردون برای رزرو نوبت آنلاین.',
        },
      },
    },
    {
      path: '/shops/:slug',
      component: () => import('@/pages/ShopDetailPage.vue'),
      meta: {
        seo: {
          title: 'رزرو نوبت آنلاین | دور‌گردون',
          description: 'مشاهده ساعات کاری و رزرو نوبت آنلاین با تقویم شمسی در دور‌گردون.',
        },
      },
    },
    {
      path: '/about',
      component: () => import('@/pages/AboutPage.vue'),
      meta: {
        seo: {
          title: 'درباره دور‌گردون | پلتفرم رزرو نوبت آنلاین',
          description:
            'آشنایی با پلتفرم رزرو نوبت آنلاین دور‌گردون؛ رزرو ۲۴/۷، تقویم شمسی، جلوگیری از تداخل نوبت و پلن رایگان برای کسب‌وکارها.',
        },
      },
    },
    {
      path: '/contact',
      component: () => import('@/pages/ContactPage.vue'),
      meta: {
        seo: {
          title: 'تماس با ما | دور‌گردون',
          description:
            'ارتباط با تیم پشتیبانی دور‌گردون از طریق فرم تماس یا ایمیل برای راهنمایی و ثبت فروشگاه.',
        },
      },
    },
    {
      path: '/help',
      component: () => import('@/pages/HelpPage.vue'),
      meta: {
        seo: {
          title: 'راهنما و سؤالات متداول | دور‌گردون',
          description:
            'پاسخ سؤالات متداول درباره رزرو نوبت، لغو نوبت، ثبت فروشگاه، تقویم شمسی و محدودیت پلن رایگان در دور‌گردون.',
        },
      },
    },

    // Auth (guest only)
    {
      path: '/login',
      component: () => import('@/pages/LoginPage.vue'),
      meta: {
        guest: true,
        seo: {
          title: 'ورود | دور‌گردون',
          description: 'ورود مشتریان و صاحبان کسب‌وکار به سامانه دور‌گردون.',
          robots: 'noindex, follow',
        },
      },
    },
    {
      path: '/register',
      component: () => import('@/pages/RegisterPage.vue'),
      meta: {
        guest: true,
        seo: {
          title: 'ثبت‌نام کاربر | دور‌گردون',
          description: 'ثبت‌نام مشتریان برای رزرو نوبت آنلاین در دور‌گردون.',
          robots: 'noindex, follow',
        },
      },
    },
    {
      path: '/register/shop',
      component: () => import('@/pages/RegisterShopPage.vue'),
      meta: {
        guest: true,
        seo: {
          title: 'ثبت فروشگاه رایگان | دور‌گردون',
          description: 'ایجاد صفحه اختصاصی رزرو نوبت برای کسب‌وکار در دور‌گردون.',
          robots: 'noindex, follow',
        },
      },
    },

    // Admin
    {
      path: '/admin/login',
      component: () => import('@/pages/admin/AdminLoginPage.vue'),
      meta: {
        guest: true,
        seo: {
          title: 'ورود مدیر سیستم | دور‌گردون',
          robots: 'noindex, nofollow',
        },
      },
    },
    { path: '/admin', redirect: '/admin/dashboard' },
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: {
        requiresAuth: true,
        role: 'system_admin',
        seo: {
          title: 'پنل مدیریت سیستم | دور‌گردون',
          robots: 'noindex, nofollow',
        },
      },
      children: [
        { path: 'dashboard', component: () => import('@/pages/admin/AdminDashboard.vue') },
        { path: 'shops', component: () => import('@/pages/admin/AdminShops.vue') },
        { path: 'users', component: () => import('@/pages/admin/AdminUsers.vue') },
        { path: 'subscriptions', component: () => import('@/pages/admin/AdminSubscriptions.vue') },
      ],
    },

    // Shop owner
    {
      path: '/shop-panel',
      component: () => import('@/layouts/ShopLayout.vue'),
      meta: {
        requiresAuth: true,
        role: 'shop_owner',
        seo: {
          title: 'پنل فروشگاه | دور‌گردون',
          robots: 'noindex, nofollow',
        },
      },
      children: [
        { path: '', redirect: 'dashboard' },
        { path: 'dashboard', component: () => import('@/pages/shop/ShopDashboard.vue') },
        { path: 'appointments', component: () => import('@/pages/shop/ShopAppointments.vue') },
        { path: 'schedule', component: () => import('@/pages/shop/ShopSchedule.vue') },
        { path: 'settings', component: () => import('@/pages/shop/ShopSettings.vue') },
        // { path: 'subscription', component: () => import('@/pages/shop/ShopSubscription.vue') },
      ],
    },

    // Customer
    {
      path: '/panel',
      component: () => import('@/layouts/CustomerLayout.vue'),
      meta: {
        requiresAuth: true,
        role: 'customer',
        seo: {
          title: 'پنل مشتری | دور‌گردون',
          robots: 'noindex, nofollow',
        },
      },
      children: [
        { path: '', redirect: 'appointments' },
        { path: 'appointments', component: () => import('@/pages/customer/MyAppointments.vue') },
      ],
    },

    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/pages/NotFoundPage.vue'),
      meta: {
        seo: {
          title: 'صفحه پیدا نشد | دور‌گردون',
          robots: 'noindex, nofollow',
        },
      },
    },
  ],
});

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore();

  if (to.meta.guest && auth.isLoggedIn) {
    if (auth.isAdmin) return next('/admin/dashboard');
    if (auth.isShopOwner) return next('/shop-panel');
    return next('/panel');
  }

  if (to.meta.requiresAuth && !auth.isLoggedIn) return next('/login');

  if (to.meta.role && auth.role !== to.meta.role) return next('/');

  next();
});

router.afterEach((to) => {
  const matchedSeo = [...to.matched]
    .reverse()
    .find((record) => record.meta.seo)?.meta.seo;
  applyRouteSeo(matchedSeo ?? {}, to.path);
});

export { router };
