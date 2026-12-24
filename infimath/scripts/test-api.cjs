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
(async () => {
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
    assert.equal((await submit(f, "GET")).code, 405);
    assert.equal((await submit({ ...f, phone: "bad" })).code, 400);
    assert.equal((await submit({ ...f, grade: "4" })).code, 400);
    assert.equal((await submit({ ...f, consent: false })).code, 400);
    const s = await submit(f);
    assert.equal(s.code, 201);
    const r = await submit({ ref: s.ref });
    assert.equal(r.grade, "6");
    assert.equal(r.classCode, f.classCode);
    assert(!r.name && !r.phone);
    assert.equal((await submit({ ref: "INF-000" })).code, 404);
    const test = {
      ...f,
      kind: "test",
      classCode: "",
      student: "Học sinh thử",
      slot: "Thứ 7, 09/01/2027 · 09:00 – 10:30",
    };
    assert.equal((await submit({ ...test, slot: "sai" })).code, 400);
    assert.equal((await submit({ ...test, student: "" })).code, 400);
    const t = await submit(test);
    assert.equal(t.code, 201);
    const found = await submit({ ref: t.ref });
    assert.equal(found.kind, "test");
    assert.equal(found.slot, test.slot);
    assert(!found.student);
    console.log("API checks passed");
  } finally {
    // Kết nối SQLite dùng chung còn giữ tệp, phải đóng thì Windows mới cho xóa thư mục tạm.
    globalThis.infimathDb?.db.close();
    rmSync(dir, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
