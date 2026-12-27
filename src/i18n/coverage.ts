import type { Dictionary } from "./types";

export interface CoverageIssue {
  path: string;
  problem: "missing-in-ar" | "missing-in-en" | "empty" | "type-mismatch" | "length-mismatch";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function walk(
  enValue: unknown,
  arValue: unknown,
  path: string,
  issues: CoverageIssue[],
): void {
  if (typeof enValue === "string" || typeof arValue === "string") {
    if (typeof enValue !== "string" || typeof arValue !== "string") {
      issues.push({ path, problem: "type-mismatch" });
      return;
    }
    const allowEmpty =
      path === "faq.description" ||
      path === "hero.headlineAfter" ||
      path === "contact.headlineAfter";
    if (!allowEmpty && enValue.trim().length === 0) issues.push({ path: `${path}#en`, problem: "empty" });
    if (!allowEmpty && arValue.trim().length === 0) issues.push({ path: `${path}#ar`, problem: "empty" });
    return;
  }

  if (typeof enValue === "number" || typeof arValue === "number" || typeof enValue === "boolean" || typeof arValue === "boolean") {
    if (typeof enValue !== typeof arValue) {
      issues.push({ path, problem: "type-mismatch" });
    }
    return;
  }

  if (Array.isArray(enValue) || Array.isArray(arValue)) {
    if (!Array.isArray(enValue) || !Array.isArray(arValue)) {
      issues.push({ path, problem: "type-mismatch" });
      return;
    }
    if (enValue.length !== arValue.length) {
      issues.push({ path, problem: "length-mismatch" });
    }
    const length = Math.min(enValue.length, arValue.length);
    for (let index = 0; index < length; index += 1) {
      walk(enValue[index], arValue[index], `${path}[${index}]`, issues);
    }
    return;
  }

  if (!isRecord(enValue) || !isRecord(arValue)) {
    if (enValue !== arValue) issues.push({ path, problem: "type-mismatch" });
    return;
  }

  const keys = new Set([...Object.keys(enValue), ...Object.keys(arValue)]);
  for (const key of keys) {
    const next = path ? `${path}.${key}` : key;
    if (!(key in enValue)) {
      issues.push({ path: next, problem: "missing-in-en" });
      continue;
    }
    if (!(key in arValue)) {
      issues.push({ path: next, problem: "missing-in-ar" });
      continue;
    }
    walk(enValue[key], arValue[key], next, issues);
  }
}

export function dictionaryCoverageIssues(en: Dictionary, ar: Dictionary): CoverageIssue[] {
  const issues: CoverageIssue[] = [];
  walk(en, ar, "", issues);
  return issues;
}
