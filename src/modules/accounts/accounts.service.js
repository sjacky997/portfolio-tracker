import * as repo from "./accounts.repository.js";
import { genId } from "../../core/id.js";
import { validate } from "../../core/validation.js";


const RULES = {
    broker_name: { required: true, type: "string" },
    currency: { enum: ["HKD", "USD", "CNY", "EUR", "GBP", "JPY"] },
  };

export async function list() {
  return repo.list();
}

export async function save(record) {
  const { valid, errors } = validate(record, RULES);
  if (!valid) throw Object.assign(new Error("驗證失敗"), { errors });
  const toSave = record.id ? record : { ...record, id: genId("acc") };
  await repo.save(toSave);
  return toSave;
}

export async function removeById(id) {
  return repo.removeById(id);
}
