// Kho nội dung của website. Trang quản trị ghi các mục đã sửa vào data/content.json,
// mục nào chưa sửa thì dùng nội dung mặc định trong lib/content.ts.
import { promises as fs } from "node:fs";
import path from "node:path";
import { defaults, type Content } from "./content";

export const dataDir = () =>
  path.resolve(process.env.INFIMATH_DATA_DIR || "./data");
const file = () => path.join(dataDir(), "content.json");

async function saved(): Promise<Partial<Content>> {
  try {
    const data = JSON.parse(await fs.readFile(file(), "utf8"));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

export async function getContent(): Promise<Content> {
  const data = await saved();
  // Chỉ lấy các mục còn thuộc tệp này. Những mục đã chuyển sang SQLite (lib/records.ts) thì bỏ qua.
  const out = { ...defaults } as Record<string, unknown>;
  for (const key of Object.keys(defaults))
    if (key in data) out[key] = data[key as keyof Content];
  return {
    ...(out as Content),
    site: { ...defaults.site, ...data.site },
  };
}

// Ghi một mục. Viết ra tệp tạm rồi đổi tên để không bao giờ để lại tệp dở dang.
export async function saveSection<K extends keyof Content>(
  key: K,
  value: Content[K],
) {
  const data = await saved();
  data[key] = value;
  await fs.mkdir(dataDir(), { recursive: true, mode: 0o700 });
  const tmp = file() + "." + process.pid + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
  await fs.rename(tmp, file());
}

// Bỏ nội dung đã sửa của một mục, quay về mặc định.
export async function resetSection(key: keyof Content) {
  const data = await saved();
  if (!(key in data)) return;
  delete data[key];
  await fs.writeFile(file(), JSON.stringify(data, null, 2), { mode: 0o600 });
}
