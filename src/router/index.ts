import {
  createRouter,
  createWebHashHistory,
  type RouteRecordRaw,
} from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useConfigStore } from "@/stores/config";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/dashboard",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
    },
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: () => import("@/views/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard",
          breadcrumbs: ["Dashboards"],
        },
      },
      {
        path: "builder",
        name: "builder",
        component: () => import("@/views/LayoutBuilder.vue"),
        meta: {
          pageTitle: "Layout Builder",
          breadcrumbs: ["Layout"],
        },
      },
      {
        path: "admin-users",
        name: "admin-users",
        component: () => import("@/views/admin-user/Index.vue"),
        meta: {
          pageTitle: "Admin User",
          breadcrumbs: ["Admin User"],
        },
      },
      {
        path: "memberform",
        name: "memberform",
        component: () => import("@/views/cms/memberform/Index.vue"),
        meta: {
          pageTitle: "Member Form",
          breadcrumbs: ["Member Form"],
        },
      },
      {
        path: "faq-category",
        name: "faq-category",
        component: () => import("@/views/cms/faq/category/Index.vue"),
        meta: {
          pageTitle: "Faq Category",
          breadcrumbs: ["Faq Category"],
        },
      },
      {
        path: "faq",
        name: "faq",
        component: () => import("@/views/cms/faq/Index.vue"),
        meta: {
          pageTitle: "FAQ",
          breadcrumbs: ["FAQ"],
        },
      },
      {
        path: "blog-category",
        name: "blog-category",
        component: () => import("@/views/cms/blog/category/Index.vue"),
        meta: {
          pageTitle: "Blog Category",
          breadcrumbs: ["Blog Category"],
        },
      },
      {
        path: "blog",
        name: "blog",
        component: () => import("@/views/cms/blog/Index.vue"),
        meta: {
          pageTitle: "Blog",
          breadcrumbs: ["Blog"],
        },
      },
      {
        path: "blog/create",
        name: "blog-create",
        component: () => import("@/views/cms/blog/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Add Blog",
          breadcrumbs: ["Add Blog"],
        },
      },
      {
        path: "blog/:id/edit",
        name: "blog-edit",
        component: () => import("@/views/cms/blog/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Edit Blog",
          breadcrumbs: ["Edit Blog"],
        },
      },
      {
        path: "event",
        name: "event",
        component: () => import("@/views/cms/event/Index.vue"),
        meta: {
          pageTitle: "Event",
          breadcrumbs: ["Event"],
        },
      },
      {
        path: "event/:eventId/gallery",
        name: "event-gallery",
        component: () => import("@/views/cms/event/gallery/Gallery.vue"),
        meta: {
          pageTitle: "Event gallery",
          breadcrumbs: ["Event gallery"],
        },
      },
      {
        path: "team",
        name: "team",
        component: () => import("@/views/cms/team/Index.vue"),
        meta: {
          pageTitle: "Team",
          breadcrumbs: ["Team"],
        },
      },
      {
        path: "team-member/:teamId",
        name: "team-member",
        component: () => import("@/views/cms/team/member/Index.vue"),
        meta: {
          pageTitle: "Team Member",
          breadcrumbs: ["Team Member"],
        },
      },
      {
        path: "popup",
        name: "popup",
        component: () => import("@/views/cms/popup/Index.vue"),
        meta: {
          pageTitle: "Popup",
          breadcrumbs: ["Popup"],
        },
      },
      {
        path: "popup/create",
        name: "popup-create",
        component: () => import("@/views/cms/blog/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Add popup",
          breadcrumbs: ["Add popup"],
        },
      },
      {
        path: "popup/:id/edit",
        name: "popup-edit",
        component: () => import("@/views/cms/blog/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Edit popup",
          breadcrumbs: ["Edit popup"],
        },
      },
      {
        path: "site-setting",
        name: "site-setting",
        component: () => import("@/views/site-setting/Index.vue"),
        meta: {
          pageTitle: "Site Setting",
          breadcrumbs: ["Site Setting"],
        },
      },
      {
        path: "email-template",
        name: "email-template",
        component: () => import("@/views/email-template/Index.vue"),
        meta: {
          pageTitle: "Email Template",
          breadcrumbs: ["Email Template"],
        },
      },
      {
        path: "slider",
        name: "slider",
        component: () => import("@/views/cms/slider/Index.vue"),
        meta: {
          pageTitle: "Slider",
          breadcrumbs: ["Slider"],
        },
      },
      {
        path: "slider/create",
        name: "slider-create",
        component: () => import("@/views/cms/slider/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Add Slider",
          breadcrumbs: ["Add Slider"],
        },
      },
      {
        path: "slider/:id/edit",
        name: "slider-edit",
        component: () => import("@/views/cms/slider/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Edit Slider",
          breadcrumbs: ["Edit Slider"],
        },
      },
      {
        path: "news-and-updates",
        name: "news-and-updates",
        component: () => import("@/views/cms/news-and-updates/Index.vue"),
        meta: {
          pageTitle: "News and updates",
          breadcrumbs: ["News and updates"],
        },
      },
      {
        path: "email-response",
        name: "email-response",
        component: () => import("@/views/cms/email-response/Index.vue"),
        meta: {
          pageTitle: "Email response",
          breadcrumbs: ["Email response"],
        },
      },
      {
        path: "club",
        name: "club",
        component: () => import("@/views/club/Index.vue"),
        meta: {
          pageTitle: "Club",
          breadcrumbs: ["Club"],
        },
      },
      {
        path: "club/create",
        name: "club-create",
        component: () => import("@/views/club/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Create club",
          breadcrumbs: ["Create club"],
        },
      },
      {
        path: "club/:id/edit",
        name: "club-edit",
        component: () => import("@/views/club/CreateAndUpdate.vue"),
        meta: {
          pageTitle: "Edit club",
          breadcrumbs: ["Edit club"],
        },
      },
      {
        path: "country",
        name: "country",
        component: () => import("@/views/country/Index.vue"),
        meta: {
          pageTitle: "Country",
          breadcrumbs: ["Country"],
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "/login",
        name: "login",
        component: () => import("@/views/auth/Login.vue"),
        meta: {
          pageTitle: "Log In",
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/SystemLayout.vue"),
    children: [
      {
        // the 404 route, when none of the above matches
        path: "/404",
        name: "404",
        component: () => import("@/views/crafted/authentication/Error404.vue"),
        meta: {
          pageTitle: "Error 404",
        },
      },
      {
        path: "/500",
        name: "500",
        component: () => import("@/views/crafted/authentication/Error500.vue"),
        meta: {
          pageTitle: "Error 500",
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  routes,
  end: false,
  history: createWebHashHistory(),
  sensitive: false,
  strict: false,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const configStore = useConfigStore();

  // current page view title
  document.title = `${to.meta.pageTitle} - ${import.meta.env.VITE_APP_NAME}`;

  // reset config to initial state
  configStore.resetLayoutConfig();

  // verify auth token before each page change
  authStore.verifyAuth();

  // before page access check if page requires authentication
  if (to.meta.middleware == "auth" && to.name != "login") {
    if (authStore.isAuthenticated) {
      next();
    } else {
      // verify auth token before each page change
      authStore.setSanctumCSRFCookie();
      next({ name: "login" });
    }
  } else {
    if (authStore.isAuthenticated) {
      next({ name: "dashboard" });
    } else {
      // verify auth token before each page change
      next();
    }
  }
  // Scroll page to top on every route change
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

export default router;
