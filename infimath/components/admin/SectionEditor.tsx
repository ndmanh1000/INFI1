"use client";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { blank, type SectionDef } from "@/lib/admin/schema";
import { ItemForm } from "@/components/admin/ItemForm";

type Item = Record<string, unknown>;

// Sửa một mục nội dung. draft là bản đang sửa, do AdminApp giữ để chuyển mục không mất.
export function SectionEditor({
  def,
  draft,
  dirty,
  onDraft,
  onSave,
  onReset,
  teachers,
}: {
  def: SectionDef;
  draft: unknown;
  dirty: boolean;
  onDraft: (value: unknown) => void;
  onSave: () => Promise<void>;
  onReset: () => Promise<void>;
  teachers: { slug: string; title: string }[];
}) {
  const [at, setAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  async function run(action: () => Promise<void>, done: string) {
    setBusy(true);
    setNote(null);
    try {
      await action();
      setNote({ ok: true, text: done });
    } catch (e) {
      setNote({ ok: false, text: (e as Error).message });
    }
    setBusy(false);
  }
  const list = (Array.isArray(draft) ? draft : []) as Item[];
  const index = Math.min(at, Math.max(list.length - 1, 0));
  const swap = (d: number) => {
    const out = [...list];
    [out[index], out[index + d]] = [out[index + d], out[index]];
    onDraft(out);
    setAt(index + d);
  };
  return (
    <section className="adm-section">
      <header>
        <div>
          <h1>{def.title}</h1>
          <p>{def.desc}</p>
        </div>
        <div className="adm-actions">
          <button
            type="button"
            className="adm-btn"
            disabled={busy}
            onClick={() =>
              confirm(
                "Bỏ mọi chỉnh sửa của mục này và quay về nội dung mặc định ban đầu?",
              ) && run(onReset, "Đã quay về nội dung mặc định.")
            }
          >
            <RotateCcw size={16} /> Về mặc định
          </button>
          <button
            type="button"
            className="adm-btn save"
            disabled={busy || !dirty}
            onClick={() => run(onSave, "Đã lưu. Website sẽ hiện nội dung mới.")}
          >
            <Save size={16} /> {dirty ? "Lưu thay đổi" : "Đã lưu"}
          </button>
        </div>
      </header>
      {note && (
        <p className={"adm-note" + (note.ok ? "" : " bad")} role="status">
          {note.text}
        </p>
      )}
      {def.kind === "strings" && (
        <label className="adm-field wide">
          <span>Mỗi dòng một mục</span>
          <textarea
            rows={10}
            value={(Array.isArray(draft) ? draft : []).join("\n")}
            onChange={(e) => onDraft(e.target.value.split("\n"))}
          />
        </label>
      )}
      {def.kind === "object" && (
        <ItemForm
          fields={def.fields}
          item={(draft ?? {}) as Item}
          onChange={onDraft}
          teachers={teachers}
        />
      )}
      {def.kind === "list" && (
        <div className="adm-list">
          <nav aria-label="Danh sách">
            {!def.fixed && (
              <button
                type="button"
                className="adm-btn"
                onClick={() => {
                  onDraft([...list, blank(def)]);
                  setAt(list.length);
                }}
              >
                <Plus size={16} /> Thêm mới
              </button>
            )}
            <ol>
              {list.map((item, i) => (
                <li key={i}>
                  <button
                    type="button"
                    aria-current={i === index}
                    onClick={() => setAt(i)}
                  >
                    {def.label?.(item).trim() || "(chưa đặt tên)"}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          {list[index] ? (
            <div>
              {!def.fixed && (
                <div className="adm-item-tools">
                  <button
                    type="button"
                    className="adm-btn"
                    disabled={!index}
                    onClick={() => swap(-1)}
                  >
                    <ArrowUp size={16} /> Lên
                  </button>
                  <button
                    type="button"
                    className="adm-btn"
                    disabled={index === list.length - 1}
                    onClick={() => swap(1)}
                  >
                    <ArrowDown size={16} /> Xuống
                  </button>
                  <button
                    type="button"
                    className="adm-btn danger"
                    onClick={() =>
                      confirm(
                        "Xóa dòng này? Thay đổi chỉ có hiệu lực sau khi bấm Lưu.",
                      ) && onDraft(list.filter((_, i) => i !== index))
                    }
                  >
                    <Trash2 size={16} /> Xóa
                  </button>
                </div>
              )}
              <ItemForm
                key={index}
                fields={def.fields}
                item={list[index]}
                onChange={(item) =>
                  onDraft(list.map((x, i) => (i === index ? item : x)))
                }
                teachers={teachers}
              />
            </div>
          ) : (
            <p>Chưa có dòng nào. Bấm “Thêm mới” để bắt đầu.</p>
          )}
        </div>
      )}
    </section>
  );
}
