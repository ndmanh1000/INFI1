// Tệp tải lên từ trang quản trị nằm trong data/uploads và được phục vụ qua /tep/<tên>.
// Không để trong public vì Next.js chỉ phục vụ các tệp public có sẵn lúc build.
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { WIDTHS } from "../images";
import { dataDir } from "../store";
import { slugify } from "./schema";

export const uploadDir = () => path.join(dataDir(), "uploads");

// Đuôi tệp được nhận và kiểu nội dung khi phục vụ. Không nhận SVG, HTML vì có thể chứa mã chạy được.
export const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  pdf: "application/pdf",
  mp4: "video/mp4",
  webm: "video/webm",
};
const images = ["jpg", "jpeg", "png", "webp"];
export const MAX_BYTES = 40 * 1024 * 1024;

// Tên tệp hợp lệ: chữ thường, số, gạch ngang và tối đa một đuôi.
export const validName = (name: string) =>
  /^[a-z0-9][a-z0-9-]{0,120}(\.[a-z0-9]{2,5})?$/.test(name);

// Kiểm tra vài byte đầu để chắc nội dung đúng với đuôi tệp.
function looksLike(ext: string, b: Buffer) {
  const hex = b.subarray(0, 12).toString("hex");
  const ascii = b.subarray(0, 12).toString("latin1");
  if (ext === "pdf") return ascii.startsWith("%PDF-");
  if (ext === "png") return hex.startsWith("89504e47");
  if (ext === "jpg" || ext === "jpeg") return hex.startsWith("ffd8ff");
  if (ext === "webp")
    return ascii.startsWith("RIFF") && ascii.slice(8, 12) === "WEBP";
  if (ext === "mp4") return ascii.slice(4, 8) === "ftyp";
  if (ext === "webm") return hex.startsWith("1a45dfa3");
  return false;
}

// Bản thu nhỏ của một ảnh WebP đã tải lên, lưu trong uploads/nho và tạo khi cần lần đầu.
// Trả về null nếu ảnh gốc không rộng hơn cỡ yêu cầu (khi đó dùng luôn ảnh gốc).
const smallPath = (name: string, width: number) =>
  path.join(uploadDir(), "nho", width + "-" + name);
export async function smallImage(name: string, width: number) {
  if (!WIDTHS.includes(width) || !name.endsWith(".webp")) return null;
  const file = smallPath(name, width);
  try {
    return await fs.readFile(file);
  } catch {}
  const sharp = (await import("sharp")).default;
  const original = await fs.readFile(path.join(uploadDir(), name));
  if (((await sharp(original).metadata()).width ?? 0) <= width) return null;
  const data = await sharp(original)
    .resize({ width })
    .webp({ quality: 82 })
    .toBuffer();
  await fs.mkdir(path.dirname(file), { recursive: true });
  // Ghi ra tệp tạm rồi đổi tên để yêu cầu khác không đọc phải tệp đang ghi dở.
  const tmp = file + "." + randomBytes(4).toString("hex");
  await fs.writeFile(tmp, data);
  await fs.rename(tmp, file).catch(() => fs.unlink(tmp).catch(() => {}));
  return data;
}

// Bản JPG 1200px dùng làm ảnh khi chia sẻ link (og:image), vì một số ứng dụng chat không đọc WebP.
const sharePath = (name: string) =>
  path.join(uploadDir(), "nho", "og-" + name.replace(/\.webp$/, ".jpg"));
export async function shareImage(name: string) {
  if (!name.endsWith(".webp")) return null;
  const file = sharePath(name);
  try {
    return await fs.readFile(file);
  } catch {}
  const sharp = (await import("sharp")).default;
  const data = await sharp(await fs.readFile(path.join(uploadDir(), name)))
    .resize({ width: 1200, height: 630, fit: "cover" })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = file + "." + randomBytes(4).toString("hex");
  await fs.writeFile(tmp, data);
  await fs.rename(tmp, file).catch(() => fs.unlink(tmp).catch(() => {}));
  return data;
}

// Xóa một tệp tải lên cùng các bản thu nhỏ của nó.
export async function removeUpload(name: string) {
  for (const file of [
    path.join(uploadDir(), name),
    ...WIDTHS.map((w) => smallPath(name, w)),
    sharePath(name),
  ])
    await fs.unlink(file).catch(() => {});
}

export async function saveUpload(original: string, bytes: Buffer) {
  let ext = (original.split(".").pop() || "").toLowerCase();
  if (ext === "gif")
    throw new Error(
      "Không nhận ảnh GIF vì rất nặng. Hãy dùng ảnh JPG, PNG, WebP hoặc video MP4.",
    );
  if (!types[ext])
    throw new Error("Chỉ nhận ảnh (JPG, PNG, WebP), PDF và video MP4, WebM.");
  if (bytes.length > MAX_BYTES) throw new Error("Tệp lớn hơn 40 MB.");
  if (!looksLike(ext, bytes))
    throw new Error("Nội dung tệp không khớp với đuôi ." + ext + ".");
  let data = bytes;
  if (images.includes(ext)) {
    // Ảnh được thu về tối đa 1920px và chuyển sang WebP cho nhẹ.
    const sharp = (await import("sharp")).default;
    data = await sharp(bytes)
      .rotate()
      .resize({
        width: 1920,
        height: 1920,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();
    ext = "webp";
  }
  const base = slugify(original.replace(/\.[^.]*$/, "")).slice(0, 60) || "tep";
  const name = base + "-" + randomBytes(4).toString("hex") + "." + ext;
  await fs.mkdir(uploadDir(), { recursive: true });
  await fs.writeFile(path.join(uploadDir(), name), data);
  // Tạo sẵn các bản thu nhỏ để người xem đầu tiên không phải chờ.
  if (ext === "webp") for (const w of WIDTHS) await smallImage(name, w);
  return { url: "/tep/" + name, name: original, bytes: data.length };
}
