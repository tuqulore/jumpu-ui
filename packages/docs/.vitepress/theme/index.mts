import Theme from "vitepress/theme";
import Landing from "./components/Landing.vue";
import "./style.css";

export default {
  extends: Theme,
  enhanceApp({ app }) {
    app.component("Landing", Landing);
  },
};
