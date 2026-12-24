// 跨模組共用的帳戶／產品選項與對照表。
import * as accountsService from "../accounts/accounts.service.js";
import * as productsService from "../products/products.service.js";

export async function accountOptions() {
  const list = await accountsService.list();
  return list.map((a) => ({ value: a.id, label: a.broker_name }));
}

export async function productOptions() {
  const list = await productsService.list();
  return list.map((p) => ({ value: p.id, label: `${p.code} ${p.name}`.trim() }));
}

export async function accountMap() {
  const list = await accountsService.list();
  return Object.fromEntries(list.map((a) => [a.id, a.broker_name]));
}

export async function productMap() {
  const list = await productsService.list();
  return Object.fromEntries(list.map((p) => [p.id, `${p.code} ${p.name}`.trim()]));
}
