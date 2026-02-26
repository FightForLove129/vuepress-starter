import { GitContributors } from "D:/workplace/learn/vuepress-starter/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-_06a231701f3412446fc4af8452f90c68/node_modules/@vuepress/plugin-git/lib/client/components/GitContributors.js";
import { GitChangelog } from "D:/workplace/learn/vuepress-starter/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-_06a231701f3412446fc4af8452f90c68/node_modules/@vuepress/plugin-git/lib/client/components/GitChangelog.js";

export default {
  enhance: ({ app }) => {
    app.component("GitContributors", GitContributors);
    app.component("GitChangelog", GitChangelog);
  },
};
