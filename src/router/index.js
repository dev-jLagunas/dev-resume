import { createRouter, createWebHistory } from "vue-router";
import PageOneView from "@/views/PageOneView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "page-one",
      component: PageOneView,
    },
  ],
});

export default router;
