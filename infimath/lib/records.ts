// Bản ghi nội dung lưu trong SQLite: tin tức, bài viết thư viện, tài liệu, giáo viên, lịch học.
// Mỗi bản ghi là một dòng, nên trang quản trị và website chỉ đọc, ghi đúng phần cần dùng
// dù có hàng nghìn bài. Nội dung đầy đủ của bản ghi nằm ở cột data (JSON),
// các cột còn lại phục vụ lọc, sắp xếp và tìm kiếm.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  levelOf,
  seeds,
  type Lesson,
  type Post,
  type Schedule,
  type Teacher,
} from "./content";
import type { Doc } from "./documents";

export type Kinds = {
  posts: Post;
  library: Lesson;
  documents: Doc;
  teachers: Teacher;
  schedules: Schedule;
};
export type Kind = keyof Kinds;
export const kinds = Object.keys(seeds) as Kind[];
export type Stored<K extends Kind> = Kinds[K] & { id: number };

// Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu.
export const norm = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .trim();
const stamp = (date: string) => date.split("/").reverse().join("");
const pad = (n: number) => String(n).padStart(2, "0");

// Với mỗi loại: cột nào lấy từ đâu và danh sách sắp theo thứ tự nào.
type Shape<T> = {
  slug?: (v: T) => string; // định danh duy nhất trong loại
  facet?: (v: T) => string; // nhóm chính để lọc (chuyên mục, cấp học, lớp)
  facet2?: (v: T) => string; // nhóm phụ
  sort: (v: T) => string;
  title: (v: T) => string;
  text: (v: T) => string; // phần chữ để tìm kiếm
  order: string;
};
const shapes: { [K in Kind]: Shape<Kinds[K]> } = {
  posts: {
    slug: (v) => v.slug,
    facet: (v) => v.category,
    sort: (v) => stamp(v.date),
    title: (v) => v.title,
    text: (v) => v.title + " " + v.summary,
    order: "sort DESC, id DESC",
  },
  library: {
    slug: (v) => v.slug,
    facet: (v) => v.level,
    facet2: (v) => String(v.grade),
    sort: (v) => stamp(v.date),
    title: (v) => v.title,
    text: (v) => v.title + " " + v.summary + " lớp " + v.grade,
    order: "sort DESC, id DESC",
  },
  documents: {
    facet: (v) => String(v.grade),
    facet2: (v) => v.kind,
    sort: (v) => pad(v.grade),
    title: (v) => v.title,
    text: (v) => v.title + " " + v.kind + " toán lớp " + v.grade,
    order: "sort ASC, id DESC",
  },
  teachers: {
    slug: (v) => v.slug,
    sort: () => "",
    title: (v) => v.name,
    text: (v) => v.name + " " + v.title + " " + v.subject,
    order: "pos ASC, id ASC",
  },
  schedules: {
    slug: (v) => v.code,
    facet: (v) => String(v.grade),
    sort: (v) => pad(v.grade) + v.code,
    title: (v) => v.code + " · " + v.name + " · " + v.mode,
    text: (v) => v.code + " " + v.name + " " + v.mode + " lớp " + v.grade,
    order: "sort ASC, id ASC",
  },
};

const dataDir = () => path.resolve(process.env.INFIMATH_DATA_DIR || "./data");

// Nạp dữ liệu lần đầu cho một loại: lấy từ data/content.json nếu trước đây đã sửa
// trong trang quản trị bản cũ, không thì lấy nội dung mẫu trong lib/content.ts.
function seed(db: DatabaseSync) {
  const done = db.prepare("SELECT 1 FROM meta WHERE key=?");
  if (kinds.every((k) => done.get("seeded:" + k))) return;
  const file = path.join(dataDir(), "content.json");
  let old: Record<string, unknown> = {};
  try {
    old = JSON.parse(readFileSync(file, "utf8"));
  } catch {}
  const pick = <K extends Kind>(k: K): Kinds[K][] =>
    Array.isArray(old[k]) ? (old[k] as Kinds[K][]) : (seeds[k] as Kinds[K][]);
  db.exec("BEGIN IMMEDIATE");
  try {
    const teachers = pick("teachers");
    for (const kind of kinds) {
      if (done.get("seeded:" + kind)) continue;
      let rows = pick(kind) as Record<string, unknown>[];
      // Bản cũ ghi giáo viên của lớp bằng số thứ tự, nay đổi sang slug.
      if (kind === "schedules")
        rows = rows.map((r) =>
          typeof r.teacher === "number"
            ? { ...r, teacher: teachers[r.teacher]?.slug ?? "" }
            : r,
        );
      rows.forEach((row, i) => insert(db, kind, row as never, i + 1));
      db.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)").run(
        "seeded:" + kind,
        new Date().toISOString(),
      );
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  // Các mục đã chuyển sang SQLite không còn đọc từ content.json: giữ một bản sao rồi gỡ khỏi tệp.
  if (kinds.some((k) => k in old)) {
    const backup = path.join(dataDir(), "content.truoc-khi-chuyen.json");
    if (!existsSync(backup))
      writeFileSync(backup, JSON.stringify(old, null, 2));
    for (const k of kinds) delete old[k];
    writeFileSync(file, JSON.stringify(old, null, 2));
  }
}

function open() {
  mkdirSync(dataDir(), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path.join(dataDir(), "infimath.sqlite"));
  db.exec(`PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL, slug TEXT, facet TEXT, facet2 TEXT,
      sort TEXT NOT NULL DEFAULT '', pos INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL DEFAULT '', search TEXT NOT NULL DEFAULT '',
      data TEXT NOT NULL, updated TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS records_slug ON records(kind, slug) WHERE slug IS NOT NULL;
    CREATE INDEX IF NOT EXISTS records_list ON records(kind, facet, sort);
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`);
  seed(db);
  return db;
}

// Một kết nối dùng chung cho cả tiến trình (giữ qua các lần nạp lại mã khi chạy dev).
const cache = globalThis as { infimathDb?: { dir: string; db: DatabaseSync } };
function db() {
  if (cache.infimathDb?.dir !== dataDir())
    cache.infimathDb = { dir: dataDir(), db: open() };
  return cache.infimathDb.db;
}

function columns<K extends Kind>(kind: K, value: Kinds[K]) {
  const s = shapes[kind];
  return {
    slug: s.slug ? s.slug(value) : null,
    facet: s.facet?.(value) ?? null,
    facet2: s.facet2?.(value) ?? null,
    sort: s.sort(value),
    title: s.title(value).slice(0, 300),
    search: norm(s.text(value)).slice(0, 2000),
    data: JSON.stringify(value),
  };
}
function insert<K extends Kind>(
  d: DatabaseSync,
  kind: K,
  value: Kinds[K],
  pos: number,
) {
  const c = columns(kind, value);
  return d
    .prepare(
      "INSERT INTO records(kind,slug,facet,facet2,sort,pos,title,search,data) VALUES(?,?,?,?,?,?,?,?,?)",
    )
    .run(
      kind,
      c.slug,
      c.facet,
      c.facet2,
      c.sort,
      pos,
      c.title,
      c.search,
      c.data,
    ).lastInsertRowid as number;
}
const parse = <K extends Kind>(row: unknown) => {
  const r = row as { id: number; data: string };
  return { ...JSON.parse(r.data), id: r.id } as Stored<K>;
};

export type Query = {
  facet?: string;
  facets?: string[]; // một trong các nhóm chính
  facet2?: string;
  q?: string;
  limit?: number;
  offset?: number;
};
function where(kind: Kind, q: Query) {
  const sql = ["kind=?"];
  const args: (string | number)[] = [kind];
  if (q.facet) (sql.push("facet=?"), args.push(q.facet));
  if (q.facets?.length)
    (sql.push("facet IN (" + q.facets.map(() => "?").join(",") + ")"),
      args.push(...q.facets));
  if (q.facet2) (sql.push("facet2=?"), args.push(q.facet2));
  for (const word of norm(q.q ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8))
    (sql.push("search LIKE ? ESCAPE '\\'"),
      args.push("%" + word.replace(/[\\%_]/g, "\\$&") + "%"));
  return { sql: sql.join(" AND "), args };
}

// Một trang của danh sách kèm tổng số bản ghi khớp điều kiện.
export function list<K extends Kind>(kind: K, q: Query = {}) {
  const w = where(kind, q);
  const limit = Math.min(Math.max(q.limit ?? 20, 1), 5000);
  const rows = db()
    .prepare(
      `SELECT id, data FROM records WHERE ${w.sql} ORDER BY ${shapes[kind].order} LIMIT ? OFFSET ?`,
    )
    .all(...w.args, limit, Math.max(q.offset ?? 0, 0));
  const total = (
    db()
      .prepare(`SELECT COUNT(*) AS n FROM records WHERE ${w.sql}`)
      .get(...w.args) as { n: number }
  ).n;
  return { items: rows.map((r) => parse<K>(r)), total };
}
// Toàn bộ bản ghi của một loại. Chỉ dùng cho loại ít dòng (giáo viên, lịch học).
export const all = <K extends Kind>(kind: K) =>
  list(kind, { limit: 5000 }).items;

// Đường dẫn và lần sửa gần nhất của mọi bản ghi một loại, cho sitemap.xml (giới hạn 45.000 dòng mỗi loại).
export const stamps = (kind: Kind) =>
  db()
    .prepare(
      "SELECT slug, facet, updated FROM records WHERE kind=? AND slug IS NOT NULL ORDER BY id DESC LIMIT 45000",
    )
    .all(kind) as {
    slug: string;
    facet: string | null;
    updated: string | null;
  }[];

export function find<K extends Kind>(kind: K, slug: string) {
  const row = db()
    .prepare("SELECT id, data FROM records WHERE kind=? AND slug=?")
    .get(kind, slug);
  return row ? parse<K>(row) : undefined;
}
export function byId<K extends Kind>(kind: K, id: number) {
  const row = db()
    .prepare("SELECT id, data FROM records WHERE kind=? AND id=?")
    .get(kind, id);
  return row ? parse<K>(row) : undefined;
}

const taken = (e: unknown) =>
  e instanceof Error && /UNIQUE/i.test(e.message)
    ? new Error("Đường dẫn hoặc mã này đã có ở một dòng khác.")
    : e;
export function create<K extends Kind>(kind: K, value: Kinds[K]) {
  try {
    const top = db()
      .prepare("SELECT COALESCE(MAX(pos),0) AS n FROM records WHERE kind=?")
      .get(kind) as { n: number };
    return insert(db(), kind, value, top.n + 1);
  } catch (e) {
    throw taken(e);
  }
}
export function update<K extends Kind>(kind: K, id: number, value: Kinds[K]) {
  const c = columns(kind, value);
  try {
    return (
      db()
        .prepare(
          "UPDATE records SET slug=?,facet=?,facet2=?,sort=?,title=?,search=?,data=?,updated=CURRENT_TIMESTAMP WHERE kind=? AND id=?",
        )
        .run(
          c.slug,
          c.facet,
          c.facet2,
          c.sort,
          c.title,
          c.search,
          c.data,
          kind,
          id,
        ).changes > 0
    );
  } catch (e) {
    throw taken(e);
  }
}
export const remove = (kind: Kind, id: number) =>
  db().prepare("DELETE FROM records WHERE kind=? AND id=?").run(kind, id)
    .changes > 0;

// Đổi chỗ với bản ghi đứng ngay trước (-1) hoặc ngay sau (1). Dùng cho loại xếp tay (giáo viên).
export function move(kind: Kind, id: number, step: -1 | 1) {
  const me = db()
    .prepare("SELECT id, pos FROM records WHERE kind=? AND id=?")
    .get(kind, id) as { id: number; pos: number } | undefined;
  if (!me) return false;
  const other = db()
    .prepare(
      step < 0
        ? "SELECT id, pos FROM records WHERE kind=? AND pos<? ORDER BY pos DESC LIMIT 1"
        : "SELECT id, pos FROM records WHERE kind=? AND pos>? ORDER BY pos ASC LIMIT 1",
    )
    .get(kind, me.pos) as { id: number; pos: number } | undefined;
  if (!other) return false;
  const set = db().prepare("UPDATE records SET pos=? WHERE id=?");
  db().exec("BEGIN IMMEDIATE");
  set.run(other.pos, me.id);
  set.run(me.pos, other.id);
  db().exec("COMMIT");
  return true;
}

// Có bản ghi nào còn nhắc tới chuỗi này không (dùng khi dọn tệp tải lên).
export const mentions = (text: string) =>
  Boolean(
    db()
      .prepare("SELECT 1 FROM records WHERE instr(data, ?) > 0 LIMIT 1")
      .get(text),
  );

// Các lớp tương ứng một cấp học, dạng chuỗi để lọc tài liệu theo cột facet.
export const gradesOf = (level: string) =>
  Array.from({ length: 12 }, (_, i) => i + 1)
    .filter((g) => levelOf(g).slug === level)
    .map(String);
