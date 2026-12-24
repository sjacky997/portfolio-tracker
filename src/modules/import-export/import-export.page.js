import { h, clear, toast, openModal } from "../../ui/components/dom.js";
import { getAll, clearStore, bulkPut, put } from "../../core/db.js";
import { STORES } from "../../core/schema.js";
import { buildBackup, parseBackup, backupFileName } from "../../core/backup.js";
import { genId } from "../../core/id.js";

const EXPORT_STORES = STORES.map((s) => s.name).filter((n) => n !== "importBatches");

async function exportBackup() {
  const data = {};
  for (const name of EXPORT_STORES) data[name] = await getAll(name);
  const backup = buildBackup(data);
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: backupFileName() });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast("備份已匯出", "success");
}

async function restoreBackup(file) {
  const text = await file.text();
  let parsed;
  try {
    parsed = parseBackup(text);
  } catch (e) {
    toast(e.message, "danger");
    return;
  }
  openModal({
    title: "還原備份",
    body: [h("p", { text: "還原會覆蓋目前所有明細資料，確定繼續？" })],
    actions: [
      { label: "取消", onClick: (c) => c() },
      {
        label: "還原",
        primary: true,
        onClick: async (c) => {
          for (const name of EXPORT_STORES) {
            await clearStore(name);
            const rows = parsed.data[name] || [];
            if (rows.length) await bulkPut(name, rows);
          }
          await put("importBatches", {
            id: genId("batch"),
            imported_at: new Date().toISOString(),
            source: file.name,
            count: (parsed.data.transactions || []).length,
            type: "restore",
          });
          c();
          toast("還原完成", "success");
        },
      },
    ],
  });
}

export function mount(root) {
  clear(root);
  root.append(h("div", { class: "page-header" }, [h("h1", { text: "匯入匯出" })]));

  const card = h("div", { class: "card" });
  const exportBtn = h("button", { class: "btn btn-primary", text: "匯出 JSON 備份", onclick: exportBackup });

  const fileInput = h("input", { type: "file", accept: "application/json", style: "display:none" });
  const restoreBtn = h("button", {
    class: "btn",
    text: "從 JSON 備份還原",
    onclick: () => fileInput.click(),
  });
  fileInput.addEventListener("change", () => {
    if (fileInput.files[0]) restoreBackup(fileInput.files[0]);
    fileInput.value = "";
  });

  card.append(exportBtn, restoreBtn, fileInput);
  root.append(card);
}
