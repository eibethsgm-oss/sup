import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const policy = await readFile(new URL("../SECURITY.md", import.meta.url), "utf8");

test("fork policy directs reports to a private GitHub channel", () => {
  assert.ok(policy.includes("https://github.com/eibethsgm-oss/sup/security/advisories/new"));
  assert.match(policy, /private vulnerability reporting/i);
  assert.match(policy, /Do not disclose vulnerability details in public/i);
});

test("fork policy does not misdirect fork reports to upstream", () => {
  assert.doesNotMatch(policy, /MSRC/i);
  assert.match(policy, /upstream project's official disclosure process/i);
});
