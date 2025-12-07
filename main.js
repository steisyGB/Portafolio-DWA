import { createApp } from "vue";
import App from "./App.vue";
import "./index.css"; // tailwind
import * as lucide from "lucide-vue-next";

const app = createApp(App);

app.use(lucide);
app.mount("#app");
