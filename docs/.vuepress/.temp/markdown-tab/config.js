import { CodeTabs } from "D:/workplace/learn/vuepress-starter/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_6470672c00e4c195a5025a8be01e5f73/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/CodeTabs.js";
import { Tabs } from "D:/workplace/learn/vuepress-starter/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_6470672c00e4c195a5025a8be01e5f73/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/Tabs.js";
import "D:/workplace/learn/vuepress-starter/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_6470672c00e4c195a5025a8be01e5f73/node_modules/@vuepress/plugin-markdown-tab/lib/client/styles/vars.css";

export default {
  enhance: ({ app }) => {
    app.component("CodeTabs", CodeTabs);
    app.component("Tabs", Tabs);
  },
};
