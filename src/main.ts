import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate"; // pinia持久化插件
import App from "./App.vue";
import router from "./router";

const pinia = createPinia();
const app = createApp(App);

// 导入element-plus样式
import "element-plus/theme-chalk/base.css";
import "element-plus/theme-chalk/el-message.css"

app.use(pinia);
pinia.use(piniaPluginPersistedstate); // 启用持久化插件
app.use(router);

app.mount("#app");
