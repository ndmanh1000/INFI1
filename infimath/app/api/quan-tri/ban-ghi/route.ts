// Các mục lưu trong SQLite (tin tức, bài viết, tài liệu, giáo viên, lịch học):
// xem danh sách theo trang, mở, thêm, sửa, xóa và đổi thứ tự từng bản ghi.
import { revalidatePath } from "next/cache";
import { guard } from "@/lib/admin/auth";
import { cleanRecord, sectionOf } from "@/lib/admin/schema";
import { removeUpload, validName } from "@/lib/admin/uploads";
import {
  all,
  byId,
  create,
  list,
  mentions,
  move,
  remove,
  update,
  type Kind,
} from "@/lib/records";
import { getContent } from "@/lib/store";

const headers = { "Cache-Control": "no-store" };
const PER_PAGE = 25;
const bad = (error: string, status = 400) =>
  Response.json({ error }, { status });
const defOf = (kind: unknown) => {
  const def = sectionOf(String(kind));
  return def?.store === "db" ? def : undefined;
};
type Row = Record<string, unknown>;

// Chỉ dựng lại những trang có hiện bản ghi vừa đổi.
function refresh(kind: Kind, ...values: (Row | undefined)[]) {
  revalidatePath("/");
  if (kind !== "documents" && kind !== "schedules")
    revalidatePath("/sitemap.xml", "layout");
  for (const v of values.filter((x) => x !== undefined)) {
    if (kind === "posts") {
      revalidatePath("/tin-tuc");
      revalidatePath("/tin-tuc/" + v.category);
      revalidatePath("/tin-tuc/" + v.category + "/" + v.slug);
    } else if (kind === "library") {
      revalidatePath("/thu-vien");
      revalidatePath("/thu-vien/" + v.level);
      revalidatePath("/thu-vien/" + v.level + "/" + v.slug);
    } else if (kind === "documents") {
      revalidatePath("/thu-vien");
      revalidatePath("/thu-vien/[level]", "page");
    } else if (kind === "teachers") {
      revalidatePath("/giao-vien");
      revalidatePath("/giao-vien/" + v.slug);
      revalidatePath("/gioi-thieu");
      revalidatePath("/chuong-trinh-hoc/[level]/[grade]", "page");
    } else {
      // Lịch học có trong phiếu đăng ký ở mọi trang.
      revalidatePath("/", "layout");
    }
  }
}

// Xóa các tệp đã tải lên mà bản ghi cũ dùng, bản ghi mới không dùng nữa và không nơi nào khác còn dùng.
async function sweep(before: Row | undefined, after: Row | undefined) {
  const urls = (v: Row | undefined) =>
    new Set(JSON.stringify(v ?? {}).match(/\/tep\/[a-z0-9.-]+/g) ?? []);
  const keep = urls(after);
  const rest = JSON.stringify(await getContent());
  for (const url of urls(before)) {
    const name = url.slice(5);
    if (
      keep.has(url) ||
      !validName(name) ||
      mentions(url) ||
      rest.includes(url)
    )
      continue;
    await removeUpload(name);
  }
}

export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const p = new URL(req.url).searchParams;
  const def = defOf(p.get("kind"));
  if (!def) return bad("Không có mục này.");
  const kind = def.key as Kind;
  if (p.has("id")) {
    const value = byId(kind, Number(p.get("id")));
    return value
      ? Response.json({ value }, { headers })
      : bad("Không tìm thấy dòng này.", 404);
  }
  // Danh sách rút gọn để chọn trong form (hiện dùng cho ô chọn giáo viên).
  if (p.has("options"))
    return Response.json(
      {
        items: all(kind).map((v) => ({
          slug: (v as Row).slug,
          title: def.label?.(v),
        })),
      },
      { headers },
    );
  const page = Math.max(Math.trunc(Number(p.get("page"))) || 1, 1);
  const found = list(kind, {
    q: (p.get("q") ?? "").slice(0, 100),
    limit: PER_PAGE,
    offset: (page - 1) * PER_PAGE,
  });
  return Response.json(
    {
      items: found.items.map((v) => ({
        id: v.id,
        title: def.label?.(v) ?? "",
      })),
      total: found.total,
      perPage: PER_PAGE,
    },
    { headers },
  );
}

async function write(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const def = defOf(body?.kind);
  if (!def) return bad("Không có mục này.");
  const kind = def.key as Kind;
  const id = Number(body.id);
  try {
    if (req.method === "DELETE") {
      const before = byId(kind, id);
      if (!before || !remove(kind, id))
        return bad("Không tìm thấy dòng này.", 404);
      await sweep(before, undefined);
      refresh(kind, before);
      return Response.json({ ok: true }, { headers });
    }
    if (req.method === "PATCH") {
      if (!def.ordered) return bad("Mục này không xếp tay được.");
      move(kind, id, body.step === 1 ? 1 : -1);
      refresh(kind, byId(kind, id));
      return Response.json({ ok: true }, { headers });
    }
    const result = cleanRecord(def, body.value);
    if ("error" in result) return bad(result.error);
    if (req.method === "POST") {
      const made = create(kind, result.value as never);
      refresh(kind, result.value);
      return Response.json({ id: made, value: byId(kind, made) }, { headers });
    }
    const before = byId(kind, id);
    if (!before || !update(kind, id, result.value as never))
      return bad("Không tìm thấy dòng này.", 404);
    await sweep(before, result.value);
    refresh(kind, before, result.value);
    return Response.json({ id, value: byId(kind, id) }, { headers });
  } catch (e) {
    return bad(e instanceof Error ? e.message : "Không lưu được.");
  }
}
export { write as POST, write as PUT, write as PATCH, write as DELETE };
