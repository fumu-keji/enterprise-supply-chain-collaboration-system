import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AppSkeleton.vue"),
    redirect: { name: "Dashboard" },
    children: [
      {
        path: "Dashboard",
        name: "Dashboard",
        meta: { activeMenuIndex: "Dashboard"},
        component: () => import("@/views/business/Dashboard/Dashboard.vue"),
      },
      {
        path: "OrderManagement",
        name: "OrderManagement",
        meta: { activeMenuIndex: "OrderManagement"},
        component: () => import("@/views/business/OrderManagement/OrderManagement.vue"),
      },
      {
        path: "LogisticsTracking",
        name: "LogisticsTracking",
        meta: { activeMenuIndex: "LogisticsTracking"},
        component: () => import("@/views/business/LogisticsTracking/LogisticsTracking.vue"),
      },
      {
        path: "MessageCenter",
        name: "MessageCenter",
        meta: { activeMenuIndex: "MessageCenter"},
        component: () => import("@/views/business/MessageCenter/MessageCenter.vue"),
      },
      {
        path: "FileSharing",
        name: "FileSharing",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/FileSharing/FileSharing.vue"),
      },
      {
        path: "DataAnalytics",
        name: "DataAnalytics",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/DataAnalytics/DataAnalytics.vue"),
      },
      {
        path: "CompanyProfiles",
        name: "CompanyProfiles",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/CompanyProfiles/CompanyProfiles.vue"),
      },
      {
        path: "Settings",
        name: "Settings",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/Settings/Settings.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
