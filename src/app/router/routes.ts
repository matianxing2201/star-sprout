import type { RouteRecordRaw } from "vue-router";

import KidLayout from "@/app/layouts/KidLayout.vue";
import { ROUTE_NAMES } from "./route-names";

/**
 * 学习阶段入口单独呈现幼儿园启蒙；小学年级目录仍由 1—6 年级内容包驱动。
 */
export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: KidLayout,
    children: [
      {
        path: "",
        name: ROUTE_NAMES.home,
        redirect: { name: ROUTE_NAMES.grades },
      },
      {
        path: "grades",
        name: ROUTE_NAMES.grades,
        component: async () => import("@/pages/kid/GradesPage.vue"),
        meta: { title: "学习阶段" },
      },
      {
        path: "kindergarten",
        name: ROUTE_NAMES.kindergarten,
        component: async () =>
          import("@/pages/kid/KindergartenPage.vue"),
        meta: { title: "幼儿园启蒙" },
      },
      {
        path: "kindergarten/story",
        name: ROUTE_NAMES.kindergartenStory,
        component: async () => import("@/pages/kid/KindergartenStoryPage.vue"),
        meta: { title: "故事表演 · 两只老鼠比胆子" },
      },
      {
        path: "kindergarten/english",
        name: ROUTE_NAMES.kindergartenEnglish,
        component: async () =>
          import("@/pages/kid/EnglishAlphabetIntroPage.vue"),
        meta: { title: "幼儿园英语字母训练营" },
      },
      {
        path: "kindergarten/english/letter/a",
        name: ROUTE_NAMES.kindergartenEnglishAlphabetASample,
        component: async () =>
          import("@/pages/kid/EnglishAlphabetASamplePage.vue"),
        meta: { title: "幼儿园英语字母 A 专题课" },
      },
      {
        path: "learn/:gradeId",
        name: ROUTE_NAMES.categories,
        component: async () => import("@/pages/kid/CategoriesPage.vue"),
        meta: { title: "学科大纲" },
      },
      {
        path: "learn/:gradeId/:categoryId/question/:questionId",
        name: ROUTE_NAMES.mathQuestion,
        component: async () => import("@/pages/kid/MathQuestionPage.vue"),
        meta: { title: "数学小练习" },
      },
      {
        path: "learn/:gradeId/:categoryId/outline",
        name: ROUTE_NAMES.mathOutline,
        component: async () => import("@/pages/kid/MathOutlinePage.vue"),
        meta: { title: "一年级上册数学大纲" },
      },
      {
        path: "learn/:gradeId/:categoryId/unit-two-practice",
        name: ROUTE_NAMES.mathUnitTwoPractice,
        component: async () => import("@/pages/kid/MathUnitTwoPracticePage.vue"),
        meta: { title: "第二单元互动练习" },
      },
      {
        path: "learn/:gradeId/:categoryId",
        name: ROUTE_NAMES.questionBank,
        component: async () =>
          import("@/pages/kid/ChineseQuestionBankPage.vue"),
        meta: { title: "一年级上册语文" },
      },
    ],
  },

  {
    path: "/:pathMatch(.*)*",
    name: ROUTE_NAMES.notFound,
    component: async () => import("@/pages/NotFoundPage.vue"),
    meta: { title: "走丢了" },
  },
];

/**
 * 开发期专用路由。
 * 图标词汇表是封闭的 —— 内容作者必须从固定列表里挑名字，所以需要一个能
 * 「看着图挑名字」的地方。它只在 DEV 注册，生产构建里不存在这条路由。
 */
if (import.meta.env.DEV) {
  routes.push({
    path: "/dev/icons",
    name: ROUTE_NAMES.iconGallery,
    component: async () => import("@/pages/dev/IconGalleryPage.vue"),
    meta: { title: "图标总览" },
  });
  routes.push({
    path: "/dev/math-unit-two-sample",
    name: ROUTE_NAMES.mathUnitTwoSample,
    component: async () =>
      import("@/pages/dev/MathUnitTwoSamplePage.vue"),
    meta: { title: "第二单元互动样题" },
  });
  routes.push({
    path: "/dev/chinese-unit-two-sample",
    name: ROUTE_NAMES.chineseUnitTwoSample,
    component: async () =>
      import("@/pages/dev/ChineseUnitTwoSamplePage.vue"),
    meta: { title: "语文第二单元互动样题" },
  });
  routes.push({
    path: "/dev/english-alphabet-a-sample",
    name: ROUTE_NAMES.englishAlphabetASampleDev,
    component: async () =>
      import("@/pages/kid/EnglishAlphabetASamplePage.vue"),
    meta: { title: "英语字母 A 互动样课" },
  });
}
