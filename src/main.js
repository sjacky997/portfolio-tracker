// 啟動入口：初始化 DB、外殼與路由，註冊 Service Worker。
import { openDB } from "./core/db.js";
import { initRouter } from "./app/router.js";
import { getPreferences } from "./modules/settings/settings.service.js";
import { applyTheme } from "./core/theme.js";

async function main() {
  await openDB();
  const pref = await getPreferences();
  applyTheme(pref.theme);

  const root = document.getElementById("app");
  initRouter(root);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("public/sw.js").catch(() => {});
  }
}

main();
