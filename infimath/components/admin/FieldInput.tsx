"use client";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { Field } from "@/lib/admin/schema";
import { UploadField } from "@/components/admin/UploadField";

type Props = {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  teachers: { slug: string; title: string }[];
};
const move = <T,>(list: T[], i: number, d: number) => {
  const out = [...list];
  [out[i], out[i + d]] = [out[i + d], out[i]];
  return out;
};

// Các đoạn [tiêu đề, nội dung] của bài viết.
function Pairs({
  value,
  onChange,
}: {
  value: string[][];
  onChange: (v: string[][]) => void;
}) {
  const set = (i: number, k: number, v: string) =>
    onChange(value.map((p, n) => (n === i ? (k ? [p[0], v] : [v, p[1]]) : p)));
  return (
    <div className="adm-blocks">
      {value.map((p, i) => (
        <div key={i} className="adm-block">
          <div className="adm-block-head">
            <b>Đoạn {i + 1}</b>
            <button
              type="button"
              title="Lên"
              disabled={!i}
              onClick={() => onChange(move(value, i, -1))}
            >
              <ArrowUp size={16} />
            </button>
            <button
              type="button"
              title="Xuống"
              disabled={i === value.length - 1}
              onClick={() => onChange(move(value, i, 1))}
            >
              <ArrowDown size={16} />
            </button>
            <button
              type="button"
              title="Xóa đoạn"
              onClick={() => onChange(value.filter((_, n) => n !== i))}
            >
              <Trash2 size={16} />
            </button>
          </div>
          <input
            type="text"
            placeholder="Tiêu đề đoạn"
            value={p[0] ?? ""}
            onChange={(e) => set(i, 0, e.target.value)}
          />
          <textarea
            rows={5}
            placeholder="Nội dung"
            value={p[1] ?? ""}
            onChange={(e) => set(i, 1, e.target.value)}
          />
        </div>
      ))}
      <button
        type="button"
        className="adm-btn"
        onClick={() => onChange([...value, ["", ""]])}
      >
        <Plus size={16} /> Thêm đoạn
      </button>
    </div>
  );
}

// Danh sách tệp đính kèm của bài viết.
function Files({
  value,
  onChange,
}: {
  value: { name: string; url: string }[];
  onChange: (v: { name: string; url: string }[]) => void;
}) {
  const set = (i: number, patch: Partial<{ name: string; url: string }>) =>
    onChange(value.map((f, n) => (n === i ? { ...f, ...patch } : f)));
  return (
    <div className="adm-blocks">
      {value.map((f, i) => (
        <div key={i} className="adm-block">
          <div className="adm-block-head">
            <b>Tệp {i + 1}</b>
            <button
              type="button"
              title="Xóa tệp"
              onClick={() => onChange(value.filter((_, n) => n !== i))}
            >
              <Trash2 size={16} />
            </button>
          </div>
          <input
            type="text"
            placeholder="Tên hiển thị"
            value={f.name}
            onChange={(e) => set(i, { name: e.target.value })}
          />
          <UploadField
            kind="file"
            value={f.url}
            onChange={(url) => set(i, { url })}
            onName={(name) => !f.name && set(i, { name })}
          />
        </div>
      ))}
      <button
        type="button"
        className="adm-btn"
        onClick={() => onChange([...value, { name: "", url: "" }])}
      >
        <Plus size={16} /> Thêm tệp
      </button>
    </div>
  );
}

// Một ô nhập, tùy theo kiểu dữ liệu khai báo trong lib/admin/schema.ts.
export function FieldInput({ field, value, onChange, teachers }: Props) {
  const text = typeof value === "string" ? value : "";
  switch (field.type) {
    case "textarea":
      return (
        <textarea
          rows={4}
          value={text}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "number":
      return (
        <input
          type="number"
          value={Number(value) || 0}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      );
    case "checkbox":
      return (
        <input
          type="checkbox"
          checked={value === true}
          onChange={(e) => onChange(e.target.checked)}
        />
      );
    case "select":
      return (
        <select
          value={String(value ?? "")}
          onChange={(e) => {
            const hit = field.options!.find(
              (o) => String(o[0]) === e.target.value,
            );
            onChange(hit ? hit[0] : e.target.value);
          }}
        >
          {field.options!.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      );
    case "teacher":
      return (
        <select value={text} onChange={(e) => onChange(e.target.value)}>
          <option value="">(chưa chọn)</option>
          {teachers.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.title}
            </option>
          ))}
        </select>
      );
    case "image":
    case "file":
    case "media":
      return <UploadField kind={field.type} value={text} onChange={onChange} />;
    case "lines":
      return (
        <textarea
          rows={5}
          placeholder="Mỗi dòng một ý"
          value={(Array.isArray(value) ? value : []).join("\n")}
          onChange={(e) => onChange(e.target.value.split("\n"))}
        />
      );
    case "pairs":
      return (
        <Pairs value={Array.isArray(value) ? value : []} onChange={onChange} />
      );
    case "files":
      return (
        <Files value={Array.isArray(value) ? value : []} onChange={onChange} />
      );
    default:
      return (
        <input
          type="text"
          value={text}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
