import { renderCrud } from "../../ui/crud.js";
import * as service from "./products.service.js";
import { labelOf, PRODUCT_TYPES } from "../../core/constants.js";

export function mount(root) {
  renderCrud(root, {
    title: "產品",
    service,
    fields: [
      { key: "product_type", label: "產品型別", type: "product_type", required: true },
      { key: "code", label: "代號", type: "text", required: true },
      { key: "name", label: "名稱", type: "text", required: true },
      { key: "sector", label: "行業板塊", type: "text" },
      { key: "market", label: "市場", type: "text" },
      { key: "currency", label: "幣種", type: "currency", required: true },
      { key: "note", label: "備註", type: "text" },
    ],
    columns: [
      { key: "code", label: "代號" },
      { key: "name", label: "名稱" },
      { key: "product_type", label: "型別", render: (r) => labelOf(PRODUCT_TYPES, r.product_type) },
      { key: "sector", label: "板塊" },
      { key: "market", label: "市場" },
      { key: "currency", label: "幣種" },
    ],
  });
}
