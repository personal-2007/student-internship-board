import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeEmail, safeResumeUrl } from "../controllers/applicationController.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test("seed preserves the five exact internship IDs", () => {
  const file = path.join(__dirname, "..", "data", "internships.json");
  const internships = JSON.parse(fs.readFileSync(file, "utf8")).internships;
  assert.deepEqual(internships.map((item) => item.id), ["INT-101", "INT-102", "INT-103", "INT-104", "INT-105"]);
  assert.equal(internships.length, 5);
});

test("email normalization is lowercase and trimmed", () => {
  assert.equal(normalizeEmail("  Student@Example.COM "), "student@example.com");
});

test("resume URL accepts only HTTP and HTTPS", () => {
  assert.equal(safeResumeUrl("https://example.com/resume.pdf"), true);
  assert.equal(safeResumeUrl("http://example.com/resume.pdf"), true);
  assert.equal(safeResumeUrl("javascript:alert(1)"), false);
  assert.equal(safeResumeUrl("not a url"), false);
});
