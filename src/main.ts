import { createApp } from "vue";
import App from "./App.vue";
import "./styles/mug.scss";

import { createPinia } from "pinia";
import piniaPluginPersistedState from "pinia-plugin-persistedstate";
import { useBeverageStore } from "./stores/beverageStore";

const pinia = createPinia();
pinia.use(piniaPluginPersistedState);

const app = createApp(App);
app.use(pinia);

const store = useBeverageStore();
store.init();

app.mount("#app");