const { mkdtempSync, rmSync } = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const dir = mkdtempSync(
  path.join(require("node:os").tmpdir(), "infimath-check-"),
);
process.env.INFIMATH_DATA_DIR = dir;
const handler = require(path.resolve(".next/server/pages/api/dang-ky.js"));
const api = handler.default ?? handler.routeModule?.userland?.default;
function submit(body, method = "POST") {
  const req = { method, headers: { "content-type": "application/json" }, body };
  const res = {
    code: 200,
    setHeader() {},
    status(c) {
      this.code = c;
      return this;
    },
    json(d) {
      return { code: this.code, ...d };
    },
    end() {
      return { code: this.code };
    },
  };
  return api(req, res);
}
try {
  const f = {
    name: "Thử nghiệm",
    phone: "0900000000",
    mode: "Tại trung tâm",
    grade: "6",
    classCode: "CS-6A",
    note: "",
    consent: true,
  };
  assert.equal(submit(f, "GET").code, 405);
  assert.equal(submit({ ...f, phone: "bad" }).code, 400);
  assert.equal(submit({ ...f, grade: "4" }).code, 400);
  assert.equal(submit({ ...f, consent: false }).code, 400);
  const s = submit(f);
  assert.equal(s.code, 201);
  const r = submit({ ref: s.ref });
  assert.equal(r.grade, "6");
  assert.equal(r.classCode, f.classCode);
  assert(!r.name && !r.phone);
  assert.equal(submit({ ref: "INF-000" }).code, 404);
  console.log("API checks passed");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
