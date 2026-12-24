"use client";
import { getPath, setPath, type Field } from "@/lib/admin/schema";
import { FieldInput } from "@/components/admin/FieldInput";

type Item = Record<string, unknown>;

// Form của một bản ghi: mỗi trường một ô, xếp hai cột.
export function ItemForm({
  fields,
  item,
  onChange,
  teachers,
}: {
  fields: Field[];
  item: Item;
  onChange: (item: Item) => void;
  teachers: { slug: string; title: string }[];
}) {
  return (
    <div className="adm-form">
      {fields.map((f) => {
        const input = (
          <FieldInput
            field={f}
            value={getPath(item, f.key)}
            onChange={(v) => onChange(setPath(item, f.key, v))}
            teachers={teachers}
          />
        );
        const check = f.type === "checkbox";
        // Các ô gồm nhiều điều khiển con không bọc trong <label> để bấm không nhảy focus.
        const group = ["pairs", "files", "image", "file", "media"].includes(
          f.type,
        );
        const Tag = group ? "div" : "label";
        return (
          <Tag
            key={f.key}
            className={
              "adm-field" + (f.wide ? " wide" : "") + (check ? " check" : "")
            }
          >
            {check && input}
            <span>{f.label}</span>
            {!check && input}
            {f.hint && <small>{f.hint}</small>}
          </Tag>
        );
      })}
    </div>
  );
}
