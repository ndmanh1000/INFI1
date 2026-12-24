// Mô tả các mục sửa được trong trang quản trị. Giao diện dựng form từ đây,
// máy chủ cũng dùng nó để lọc và chuẩn hóa dữ liệu trước khi lưu (xem clean bên dưới).
import { formats, levels, newsCategories, type Content } from "../content";
import { documentKinds } from "../documents";
import type { Kind } from "../records";

export type FieldType =
  | "text" // một dòng chữ
  | "textarea" // đoạn văn
  | "number"
  | "select"
  | "checkbox"
  | "link" // đường dẫn trong website hoặc https://
  | "image" // ảnh, có nút tải lên
  | "file" // tệp PDF, có nút tải lên
  | "media" // ảnh hoặc video, có nút tải lên
  | "lines" // danh sách dòng chữ, mỗi dòng một ý
  | "pairs" // các đoạn [tiêu đề, nội dung] của bài viết
  | "files" // danh sách tệp đính kèm {name, url}
  | "teacher"; // chọn giáo viên, lưu slug của thầy cô

export type Field = {
  key: string; // có thể lồng một cấp, ví dụ "media.src"
  label: string;
  type: FieldType;
  options?: (string | number)[][]; // [giá trị, nhãn] cho select
  hint?: string;
  wide?: boolean; // chiếm cả hàng
};

export type SectionKey = keyof Content | Kind;
export type SectionDef = {
  key: SectionKey;
  title: string;
  desc: string;
  // object: một bản ghi. list: danh sách bản ghi. strings: danh sách dòng chữ.
  kind: "object" | "list" | "strings";
  fields: Field[];
  // Tên hiển thị của một bản ghi trong danh sách.
  label?: (item: Record<string, unknown>) => string;
  // fixed: số bản ghi cố định, không thêm bớt.
  fixed?: boolean;
  // Ô tự sinh slug từ ô này khi slug để trống.
  slugFrom?: string;
  // db: mỗi bản ghi là một dòng trong SQLite (lib/records.ts), danh sách chia trang và lưu từng bản ghi.
  // Không ghi gì: cả mục nằm trong data/content.json và lưu một lần.
  store?: "db";
  // Danh sách xếp tay bằng nút Lên, Xuống.
  ordered?: boolean;
};

const gradeOptions = levels.flatMap((l) =>
  l.grades.map((g) => [g, "Lớp " + g]),
);
const str = (v: unknown) => (typeof v === "string" ? v : "");

export const sections: SectionDef[] = [
  {
    key: "site",
    title: "Thông tin trung tâm",
    desc: "Tên, liên hệ, mạng xã hội và link tải App. Hiện ở chân trang, trang Liên hệ và nút liên hệ nổi.",
    kind: "object",
    fields: [
      { key: "name", label: "Tên trung tâm", type: "text" },
      { key: "slogan", label: "Khẩu hiệu", type: "text" },
      { key: "phone", label: "Số điện thoại", type: "text" },
      { key: "email", label: "Email", type: "text" },
      { key: "address", label: "Địa chỉ", type: "text", wide: true },
      { key: "hours", label: "Giờ làm việc", type: "text" },
      { key: "schoolYear", label: "Năm học", type: "text" },
      {
        key: "zalo",
        label: "Số Zalo",
        type: "text",
        hint: "Để trống thì ẩn nút Zalo.",
      },
      {
        key: "messenger",
        label: "Messenger",
        type: "text",
        hint: "Tên trang Facebook (phần sau facebook.com/) hoặc link m.me. Để trống thì ẩn.",
      },
      {
        key: "map",
        label: "Link nhúng Google Maps",
        type: "link",
        wide: true,
        hint: "Google Maps → Chia sẻ → Nhúng bản đồ → sao chép phần src. Để trống thì ẩn bản đồ.",
      },
      {
        key: "appStore",
        label: "Link App Store",
        type: "link",
        hint: "Để trống thì nút hiện “Sắp ra mắt”.",
      },
      { key: "googlePlay", label: "Link Google Play", type: "link" },
      {
        key: "demo",
        label: "Hiện các dòng ghi chú “dữ liệu mẫu, minh họa”",
        type: "checkbox",
        wide: true,
        hint: "Bỏ chọn khi nội dung đã là thông tin thật.",
      },
    ],
  },
  {
    key: "banners",
    title: "Banner trang chủ",
    desc: "Các slide ở đầu trang chủ. Mỗi slide có tiêu đề hai dòng, mô tả, hai nút và một ảnh hoặc video.",
    kind: "list",
    label: (b) => str(b.first) + " " + str(b.second),
    fields: [
      { key: "first", label: "Tiêu đề dòng 1", type: "text" },
      { key: "second", label: "Tiêu đề dòng 2 (màu nhấn)", type: "text" },
      { key: "intro", label: "Mô tả", type: "textarea", wide: true },
      { key: "label", label: "Chữ nút chính", type: "text" },
      { key: "url", label: "Link nút chính", type: "link" },
      { key: "label2", label: "Chữ nút phụ", type: "text" },
      { key: "url2", label: "Link nút phụ", type: "link" },
      {
        key: "media.type",
        label: "Loại hình minh họa",
        type: "select",
        options: [
          ["image", "Ảnh"],
          ["video", "Video"],
        ],
      },
      {
        key: "media.cutout",
        label: "Ảnh nền trong suốt (đặt nổi trên hình tròn)",
        type: "checkbox",
      },
      {
        key: "media.src",
        label: "Ảnh hoặc video",
        type: "media",
        wide: true,
        hint: "Ảnh tự chuyển sang WebP. Video dùng tệp .mp4 hoặc .webm.",
      },
      {
        key: "media.poster",
        label: "Ảnh chờ của video",
        type: "image",
        wide: true,
        hint: "Chỉ dùng khi loại là Video.",
      },
    ],
  },
  {
    key: "grades",
    title: "Chương trình 12 lớp",
    desc: "Lời giới thiệu và nội dung học theo hai học kỳ của từng lớp.",
    kind: "list",
    fixed: true,
    label: (g) => "Lớp " + g.grade,
    fields: [
      {
        key: "intro",
        label: "Giới thiệu chương trình",
        type: "textarea",
        wide: true,
      },
      { key: "hk1", label: "Nội dung học kỳ I", type: "lines" },
      { key: "hk2", label: "Nội dung học kỳ II", type: "lines" },
    ],
  },
  {
    key: "terms",
    title: "Mốc năm học",
    desc: "Ngày bắt đầu và kết thúc của học kỳ I, học kỳ II và khóa hè, hiện ở trang từng lớp.",
    kind: "list",
    fixed: true,
    label: (t) => str(t.name),
    fields: [
      { key: "name", label: "Tên", type: "text" },
      { key: "from", label: "Từ ngày (dd/mm/yyyy)", type: "text" },
      { key: "to", label: "Đến ngày (dd/mm/yyyy)", type: "text" },
    ],
  },
  {
    key: "schedules",
    store: "db",
    title: "Lịch học các lớp",
    desc: "Mỗi dòng là một lớp đang tuyển sinh. Mã lớp phải khác nhau.",
    kind: "list",
    label: (s) => str(s.code) + " · " + str(s.name) + " · " + str(s.mode),
    fields: [
      { key: "code", label: "Mã lớp", type: "text" },
      { key: "name", label: "Tên lớp", type: "text" },
      {
        key: "grade",
        label: "Khối lớp",
        type: "select",
        options: gradeOptions,
      },
      {
        key: "mode",
        label: "Hình thức",
        type: "select",
        options: formats.map((f) => [f, f]),
      },
      { key: "days", label: "Ngày học", type: "text" },
      { key: "time", label: "Giờ học", type: "text" },
      { key: "start", label: "Khai giảng (dd/mm/yyyy)", type: "text" },
      { key: "teacher", label: "Giáo viên", type: "teacher" },
    ],
  },
  {
    key: "teachers",
    store: "db",
    ordered: true,
    title: "Đội ngũ giáo viên",
    desc: "Ảnh, tên, chức danh và thành tích của từng thầy cô. Thứ tự ở đây là thứ tự hiện trên website. Lịch học ghi giáo viên theo đường dẫn của thầy cô, nên khi đổi đường dẫn hoặc xóa một thầy cô hãy chọn lại giáo viên ở mục Lịch học.",
    kind: "list",
    label: (t) => str(t.name),
    slugFrom: "name",
    fields: [
      { key: "name", label: "Họ tên", type: "text" },
      { key: "title", label: "Chức danh", type: "text" },
      { key: "subject", label: "Môn / khối phụ trách", type: "text" },
      {
        key: "slug",
        label: "Đường dẫn",
        type: "text",
        hint: "Chữ thường không dấu, nối bằng gạch ngang. Để trống sẽ tự tạo từ họ tên.",
      },
      {
        key: "photo",
        label: "Ảnh chân dung (nên vuông)",
        type: "image",
        wide: true,
      },
      { key: "bio", label: "Giới thiệu", type: "textarea", wide: true },
      {
        key: "achievements",
        label: "Thành tích và kinh nghiệm",
        type: "lines",
        wide: true,
      },
    ],
  },
  {
    key: "testSessions",
    title: "Đợt test năng lực",
    desc: "Mỗi dòng một đợt, viết theo mẫu: Thứ 7, 09/01/2027 · 09:00 – 10:30",
    kind: "strings",
    fields: [],
  },
  {
    key: "documents",
    store: "db",
    title: "Tài liệu và đề luyện tập",
    desc: "Kho tệp ở trang Thư viện kiến thức. Học sinh bấm Xem để đọc ngay hoặc Tải về.",
    kind: "list",
    label: (d) => "Lớp " + d.grade + " · " + str(d.title),
    fields: [
      { key: "title", label: "Tên tài liệu", type: "text", wide: true },
      {
        key: "grade",
        label: "Khối lớp",
        type: "select",
        options: gradeOptions,
      },
      {
        key: "kind",
        label: "Loại",
        type: "select",
        options: documentKinds.map((k) => [k, k]),
      },
      {
        key: "detail",
        label: "Mô tả ngắn",
        type: "text",
        wide: true,
        hint: "Ví dụ: 5 câu · 45 phút",
      },
      {
        key: "url",
        label: "Tệp PDF",
        type: "file",
        wide: true,
        hint: "Tải tệp PDF lên, hoặc dán link chia sẻ Google Drive.",
      },
    ],
  },
  {
    key: "library",
    store: "db",
    title: "Bài viết thư viện",
    desc: "Bài viết kiến thức theo cấp học, có thể kèm tệp đính kèm.",
    kind: "list",
    label: (p) => str(p.title),
    slugFrom: "title",
    fields: [
      { key: "title", label: "Tiêu đề", type: "text", wide: true },
      {
        key: "level",
        label: "Cấp học",
        type: "select",
        options: levels.map((l) => [l.slug, l.title]),
      },
      { key: "grade", label: "Lớp", type: "select", options: gradeOptions },
      { key: "date", label: "Ngày đăng (dd/mm/yyyy)", type: "text" },
      {
        key: "slug",
        label: "Đường dẫn",
        type: "text",
        hint: "Để trống sẽ tự tạo từ tiêu đề.",
      },
      { key: "photo", label: "Ảnh bìa (tỉ lệ 3:2)", type: "image", wide: true },
      { key: "summary", label: "Tóm tắt", type: "textarea", wide: true },
      { key: "body", label: "Nội dung", type: "pairs", wide: true },
      { key: "files", label: "Tài liệu đính kèm", type: "files", wide: true },
    ],
  },
  {
    key: "posts",
    store: "db",
    title: "Tin tức",
    desc: "Tin tức Infimath, tin giáo dục và tin tuyển dụng.",
    kind: "list",
    label: (p) => str(p.title),
    slugFrom: "title",
    fields: [
      { key: "title", label: "Tiêu đề", type: "text", wide: true },
      {
        key: "category",
        label: "Chuyên mục",
        type: "select",
        options: newsCategories.map((c) => [c.slug, c.title]),
      },
      { key: "date", label: "Ngày đăng (dd/mm/yyyy)", type: "text" },
      {
        key: "slug",
        label: "Đường dẫn",
        type: "text",
        hint: "Để trống sẽ tự tạo từ tiêu đề.",
      },
      { key: "photo", label: "Ảnh bìa (tỉ lệ 3:2)", type: "image", wide: true },
      { key: "summary", label: "Tóm tắt", type: "textarea", wide: true },
      { key: "body", label: "Nội dung", type: "pairs", wide: true },
    ],
  },
];

export const sectionOf = (key: string) => sections.find((s) => s.key === key);

// Tạo slug không dấu từ một dòng chữ.
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// Chỉ nhận đường dẫn trong website hoặc http(s), tránh các dạng như javascript:.
const safeUrl = (v: unknown) => {
  const s = str(v).trim().slice(0, 600);
  return /^(\/(?!\/)|https?:\/\/)/.test(s) ? s : "";
};
// Ảnh chỉ nhận tệp WebP đã tải lên (/tep/…) hoặc ảnh có sẵn của website (/images/…),
// không nhận link ảnh bên ngoài vì ảnh đó không qua bước nén. Video chỉ nhận tệp đã tải lên.
const isImage = (s: string) =>
  /^\/(tep\/[a-z0-9-]+|images\/[a-z0-9/_-]+)\.webp$/.test(s);
const imageUrl = (v: unknown, video = false) => {
  const s = str(v).trim();
  return isImage(s) || (video && /^\/tep\/[a-z0-9-]+\.(mp4|webm)$/.test(s))
    ? s
    : "";
};
const text = (v: unknown, max: number) => str(v).trim().slice(0, max);

function cleanField(f: Field, v: unknown): unknown {
  switch (f.type) {
    case "text":
      return text(v, 300);
    case "textarea":
      return text(v, 6000);
    case "number":
      return Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : 0;
    case "teacher":
      return slugify(str(v));
    case "checkbox":
      return v === true;
    case "select": {
      const hit = f.options!.find((o) => String(o[0]) === String(v));
      return (hit ?? f.options![0])[0];
    }
    case "link":
    case "image":
      return imageUrl(v);
    case "media":
      return imageUrl(v, true);
    case "file":
      return safeUrl(v);
    case "lines":
      return (Array.isArray(v) ? v : [])
        .map((x) => text(x, 400))
        .filter(Boolean)
        .slice(0, 60);
    case "pairs":
      return (Array.isArray(v) ? v : [])
        .map((x) =>
          Array.isArray(x) ? [text(x[0], 300), text(x[1], 6000)] : [],
        )
        .filter((x) => x[0] || x[1])
        .slice(0, 40);
    case "files":
      return (Array.isArray(v) ? v : [])
        .map((x) => ({ name: text(x?.name, 300), url: safeUrl(x?.url) }))
        .filter((x) => x.name && x.url)
        .slice(0, 30);
  }
}

export function getPath(item: Record<string, unknown>, key: string): unknown {
  return key
    .split(".")
    .reduce<unknown>(
      (o, k) =>
        o && typeof o === "object"
          ? (o as Record<string, unknown>)[k]
          : undefined,
      item,
    );
}
export function setPath(
  item: Record<string, unknown>,
  key: string,
  value: unknown,
): Record<string, unknown> {
  const [head, ...rest] = key.split(".");
  if (!rest.length) return { ...item, [head]: value };
  const inner = item[head];
  return {
    ...item,
    [head]: setPath(
      inner && typeof inner === "object"
        ? (inner as Record<string, unknown>)
        : {},
      rest.join("."),
      value,
    ),
  };
}

function cleanItem(
  def: SectionDef,
  raw: unknown,
  keep: Record<string, unknown>,
) {
  const src =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  let out: Record<string, unknown> = { ...keep };
  for (const f of def.fields)
    out = setPath(out, f.key, cleanField(f, getPath(src, f.key)));
  if (def.slugFrom) {
    out.slug = slugify(str(out.slug) || str(out[def.slugFrom]));
  }
  return out;
}

// Chuẩn hóa dữ liệu một mục trước khi lưu. Trả về chuỗi nếu có lỗi cần báo cho người sửa.
export function clean(
  def: SectionDef,
  value: unknown,
  current: Content,
): { value: unknown } | { error: string } {
  if (def.kind === "strings")
    return {
      value: (Array.isArray(value) ? value : [])
        .map((x) => text(x, 200))
        .filter(Boolean)
        .slice(0, 60),
    };
  if (def.kind === "object") return { value: cleanItem(def, value, {}) };
  const list = Array.isArray(value) ? value.slice(0, 500) : [];
  const now = current[def.key as keyof Content] as Record<string, unknown>[];
  if (def.fixed) {
    // Số bản ghi cố định: giữ nguyên các trường không sửa được (ví dụ số lớp).
    if (list.length !== now.length)
      return { error: "Số dòng của mục này không đổi được." };
    return { value: list.map((x, i) => cleanItem(def, x, now[i])) };
  }
  const items = list.map((x) => cleanItem(def, x, {}));
  for (const unique of ["slug", "code"]) {
    if (!def.fields.some((f) => f.key === unique)) continue;
    const seen = new Set<string>();
    for (const it of items) {
      const v = str(it[unique]);
      if (!v)
        return {
          error:
            "Có dòng chưa có " +
            (unique === "slug" ? "tiêu đề hoặc đường dẫn" : "mã lớp") +
            ".",
        };
      if (seen.has(v))
        return {
          error:
            (unique === "slug" ? "Đường dẫn" : "Mã lớp") +
            " “" +
            v +
            "” bị trùng.",
        };
      seen.add(v);
    }
  }
  return { value: items };
}

// Bản ghi trống khi bấm Thêm.
export function blank(def: SectionDef): Record<string, unknown> {
  let out: Record<string, unknown> = {};
  for (const f of def.fields)
    out = setPath(out, f.key, cleanField(f, undefined));
  return out;
}

// Chuẩn hóa một bản ghi của mục lưu trong SQLite trước khi ghi.
export function cleanRecord(
  def: SectionDef,
  raw: unknown,
): { value: Record<string, unknown> } | { error: string } {
  const value = cleanItem(def, raw, {});
  if (def.slugFrom && !value.slug)
    return { error: "Cần nhập tiêu đề (hoặc họ tên) để tạo đường dẫn." };
  if (def.key === "schedules" && !value.code)
    return { error: "Cần nhập mã lớp." };
  if (def.key === "documents" && !value.title)
    return { error: "Cần nhập tên tài liệu." };
  return { value };
}
