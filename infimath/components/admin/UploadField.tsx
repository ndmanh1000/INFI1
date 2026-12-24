"use client";
import { useRef, useState } from "react";
import { LoaderCircle, Upload, X } from "lucide-react";
import { upload } from "@/components/admin/api";

const accepts = {
  image: "image/jpeg,image/png,image/webp",
  file: "application/pdf",
  media: "image/jpeg,image/png,image/webp,video/mp4,video/webm",
};

// Ô đường dẫn tệp kèm nút tải lên. Tải xong thì điền đường dẫn mới vào ô.
// Ảnh và video chỉ lấy từ tệp tải lên (ô đường dẫn chỉ để xem), riêng tệp PDF còn dán được link Google Drive.
export function UploadField({
  kind,
  value,
  onChange,
  onName,
}: {
  kind: keyof typeof accepts;
  value: string;
  onChange: (url: string) => void;
  onName?: (name: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const done = await upload(file);
      onChange(done.url);
      onName?.(done.name.replace(/\.[^.]*$/, ""));
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  }
  const video = /\.(mp4|webm)$/i.test(value);
  const image = kind !== "file" && value && !video;
  return (
    <div className="adm-upload">
      {image && <img src={value} alt="" />}
      {video && <video src={value} muted controls />}
      <div>
        <input
          type="text"
          value={value}
          readOnly={kind !== "file"}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            kind === "file"
              ? "/tep/… hoặc link Google Drive"
              : "Chưa có ảnh, bấm Tải lên"
          }
        />
        <button
          type="button"
          className="adm-btn"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          {busy ? (
            <LoaderCircle className="adm-spin" size={16} />
          ) : (
            <Upload size={16} />
          )}
          {busy ? "Đang tải lên…" : "Tải lên"}
        </button>
        {kind !== "file" && value && (
          <button
            type="button"
            className="adm-btn"
            aria-label="Bỏ tệp này"
            title="Bỏ tệp này"
            onClick={() => onChange("")}
          >
            <X size={16} />
          </button>
        )}
        <input
          ref={input}
          type="file"
          hidden
          accept={accepts[kind]}
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
