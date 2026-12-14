import type { PrimerTrabajoPersisted } from "./types";

const STORAGE_KEY = "mdpdev-primer-trabajo-v1";

export function read(): PrimerTrabajoPersisted {
  if (typeof window === "undefined") {
    return { schemaVersion: 1, checklistCheckedIds: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { schemaVersion: 1, checklistCheckedIds: [] };
    const parsed = JSON.parse(raw) as PrimerTrabajoPersisted;
    if (parsed.schemaVersion !== 1) return { schemaVersion: 1, checklistCheckedIds: [] };
    return {
      schemaVersion: 1,
      diagnosticResult: parsed.diagnosticResult,
      checklistCheckedIds: Array.isArray(parsed.checklistCheckedIds) ? parsed.checklistCheckedIds : [],
      hrQuizResult: parsed.hrQuizResult,
      hrQuizEnResult: parsed.hrQuizEnResult,
    };
  } catch {
    return { schemaVersion: 1, checklistCheckedIds: [] };
  }
}

export function write(data: PrimerTrabajoPersisted) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
