"use client";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Search, Trash2 } from "lucide-react";
import { blank, type SectionDef } from "@/lib/admin/schema";
import { call, json } from "@/components/admin/api";
import { ItemForm } from "@/components/admin/ItemForm";
import { Pager } from "@/components/sections/Pager";

type Item = Record<string, unknown>;
type Line = { id: number; title: string };
type Options = { slug: string; title: string }[];
const same = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);

// Sửa một mục lưu trong SQLite: danh sách chia trang có ô tìm ở bên trái,
// form của một bản ghi ở bên phải. Mỗi lần chỉ tải và lưu đúng một bản ghi.
export function RecordEditor({
  def,
  teachers,
  onDirty,
  onSaved,
}: {
  def: SectionDef;
  teachers: Options;
  onDirty: (dirty: boolean) => void;
  onSaved: () => void;
}) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [lines, setLines] = useState<{
    items: Line[];
    total: number;
    perPage: number;
  } | null>(null);
  // id: số là bản ghi đang mở, 0 là bản ghi mới chưa lưu, null là chưa mở gì.
  const [id, setId] = useState<number | null>(null);
  const [draft, setDraft] = useState<Item | null>(null);
  const [saved, setSaved] = useState<Item | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const dirty = draft !== null && !same(draft, saved);
  useEffect(() => onDirty(dirty), [dirty, onDirty]);

  const load = useCallback(
    (signal?: AbortSignal) =>
      call<{ items: Line[]; total: number; perPage: number }>(
        `ban-ghi/?kind=${def.key}&q=${encodeURIComponent(q)}&page=${page}&_=`,
        { signal },
      )
        .then(setLines)
        .catch(
          (e) =>
            e.name !== "AbortError" && setNote({ ok: false, text: e.message }),
        ),
    [def.key, q, page],
  );
  useEffect(() => {
    // Chờ ngừng gõ một chút rồi mới tìm.
    const control = new AbortController();
    const timer = setTimeout(() => load(control.signal), q ? 250 : 0);
    return () => {
      clearTimeout(timer);
      control.abort();
    };
  }, [load, q]);

  const leave = () =>
    !dirty || confirm("Dòng đang sửa có thay đổi chưa lưu. Bỏ thay đổi?");
  async function open(next: number) {
    if (next === id || !leave()) return;
    setNote(null);
    try {
      const { value } = await call<{ value: Item }>(
        `ban-ghi/?kind=${def.key}&id=${next}&_=`,
      );
      setId(next);
      setDraft(value);
      setSaved(value);
    } catch (e) {
      setNote({ ok: false, text: (e as Error).message });
    }
  }
  function add() {
    if (!leave()) return;
    setNote(null);
    setId(0);
    setDraft(blank(def));
    setSaved(null);
  }
  async function run(action: () => Promise<string>) {
    setBusy(true);
    setNote(null);
    try {
      setNote({ ok: true, text: await action() });
      await load();
      onSaved();
    } catch (e) {
      setNote({ ok: false, text: (e as Error).message });
    }
    setBusy(false);
  }
  const save = () =>
    run(async () => {
      const done = await call<{ id: number; value: Item }>(
        "ban-ghi",
        json(id ? "PUT" : "POST", { kind: def.key, id, value: draft }),
      );
      setId(done.id);
      setDraft(done.value);
      setSaved(done.value);
      return "Đã lưu. Website sẽ hiện nội dung mới.";
    });
  const del = () =>
    confirm("Xóa hẳn dòng này khỏi website?") &&
    run(async () => {
      if (id) await call("ban-ghi", json("DELETE", { kind: def.key, id }));
      setId(null);
      setDraft(null);
      setSaved(null);
      return "Đã xóa.";
    });
  const shift = (step: number) =>
    run(async () => {
      await call("ban-ghi", json("PATCH", { kind: def.key, id, step }));
      return "Đã đổi thứ tự.";
    });
  const pages = lines ? Math.ceil(lines.total / lines.perPage) : 1;
  return (
    <section className="adm-section">
      <header>
        <div>
          <h1>{def.title}</h1>
          <p>{def.desc}</p>
        </div>
        <div className="adm-actions">
          <button type="button" className="adm-btn" onClick={add}>
            <Plus size={16} /> Thêm mới
          </button>
          <button
            type="button"
            className="adm-btn save"
            disabled={busy || !dirty}
            onClick={save}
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
      <div className="adm-list">
        <nav aria-label="Danh sách">
          <label className="adm-find">
            <Search size={16} />
            <input
              type="search"
              placeholder="Tìm trong mục này…"
              aria-label="Tìm trong mục này"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
            />
          </label>
          <small>{lines ? lines.total + " dòng" : "Đang tải…"}</small>
          <ol>
            {id === 0 && (
              <li>
                <button type="button" aria-current>
                  (dòng mới, chưa lưu)
                </button>
              </li>
            )}
            {lines?.items.map((line) => (
              <li key={line.id}>
                <button
                  type="button"
                  aria-current={line.id === id}
                  onClick={() => open(line.id)}
                >
                  {line.title.trim() || "(chưa đặt tên)"}
                </button>
              </li>
            ))}
          </ol>
          <Pager page={page} pages={pages} onGo={setPage} label={def.title} />
        </nav>
        {draft ? (
          <div>
            <div className="adm-item-tools">
              {def.ordered && id !== 0 && !q && (
                <>
                  <button
                    type="button"
                    className="adm-btn"
                    disabled={busy || dirty}
                    onClick={() => shift(-1)}
                  >
                    <ArrowUp size={16} /> Lên
                  </button>
                  <button
                    type="button"
                    className="adm-btn"
                    disabled={busy || dirty}
                    onClick={() => shift(1)}
                  >
                    <ArrowDown size={16} /> Xuống
                  </button>
                </>
              )}
              <button
                type="button"
                className="adm-btn danger"
                disabled={busy}
                onClick={del}
              >
                <Trash2 size={16} /> Xóa
              </button>
            </div>
            <ItemForm
              key={id}
              fields={def.fields}
              item={draft}
              onChange={setDraft}
              teachers={teachers}
            />
          </div>
        ) : (
          <p className="adm-empty">
            Chọn một dòng ở bên trái để sửa, hoặc bấm “Thêm mới”.
          </p>
        )}
      </div>
    </section>
  );
}
