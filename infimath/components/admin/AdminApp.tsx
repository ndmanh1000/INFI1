"use client";
import { useCallback, useEffect, useState } from "react";
import { ExternalLink, Inbox, LogOut } from "lucide-react";
import type { Content } from "@/lib/content";
import { sections } from "@/lib/admin/schema";
import { call, json } from "@/components/admin/api";
import { Registrations } from "@/components/admin/Registrations";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { SectionEditor } from "@/components/admin/SectionEditor";

type Drafts = Record<string, unknown>;
const noop = () => {};
const same = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);

// Trang quản trị: menu các mục bên trái, form sửa bên phải.
export function AdminApp({ ephemeral = false }: { ephemeral?: boolean }) {
  const [saved, setSaved] = useState<Content | null>(null);
  const [drafts, setDrafts] = useState<Drafts>({});
  const [tab, setTab] = useState<string>("site");
  const [error, setError] = useState("");
  // Mục lưu trong SQLite đang có bản ghi sửa dở.
  const [recordDirty, setRecordDirty] = useState(false);
  const [teachers, setTeachers] = useState<{ slug: string; title: string }[]>(
    [],
  );
  const loadTeachers = useCallback(
    () =>
      call<{ items: { slug: string; title: string }[] }>(
        "ban-ghi/?kind=teachers&options=1&_=",
      )
        .then((d) => setTeachers(d.items))
        .catch(() => {}),
    [],
  );
  useEffect(() => {
    call<Content>("content")
      .then((c) => {
        setSaved(c);
        setDrafts(c);
      })
      .catch((e) => setError(e.message));
    loadTeachers();
    const hash = location.hash.slice(1);
    if (hash) setTab(hash);
  }, [loadTeachers]);
  const dirty = (key: string) =>
    Boolean(saved) &&
    key in saved! &&
    !same(drafts[key], saved![key as keyof Content]);
  const anyDirty = recordDirty || sections.some((s) => dirty(s.key));
  useEffect(() => {
    // Nhắc khi đóng trang mà còn thay đổi chưa lưu.
    if (!anyDirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [anyDirty]);
  function open(key: string) {
    if (key === tab) return;
    if (
      recordDirty &&
      !confirm("Dòng đang sửa có thay đổi chưa lưu. Bỏ thay đổi?")
    )
      return;
    setRecordDirty(false);
    setTab(key);
    history.replaceState(null, "", "#" + key);
    scrollTo(0, 0);
  }
  async function send(key: string, body: object) {
    const done = await call<{ value: unknown }>(
      "content",
      json("PUT", { section: key, ...body }),
    );
    setSaved((c) => c && ({ ...c, [key]: done.value } as Content));
    setDrafts((d) => ({ ...d, [key]: done.value }));
  }
  async function logout() {
    if (anyDirty && !confirm("Còn thay đổi chưa lưu. Vẫn đăng xuất?")) return;
    await call("logout", { method: "POST" });
    location.reload();
  }
  const def = sections.find((s) => s.key === tab);
  return (
    <div className="adm">
      <aside>
        <b className="adm-brand">INFIMATH · Quản trị</b>
        <nav>
          <small>Nội dung website</small>
          {sections.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-current={tab === s.key}
              onClick={() => open(s.key)}
            >
              {s.title}
              {(dirty(s.key) || (recordDirty && tab === s.key)) && (
                <i title="Có thay đổi chưa lưu" />
              )}
            </button>
          ))}
          <small>Học viên</small>
          <button
            type="button"
            aria-current={tab === "dang-ky"}
            onClick={() => open("dang-ky")}
          >
            <Inbox size={16} /> Đăng ký
          </button>
        </nav>
        <div className="adm-foot">
          <a href="/" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} /> Xem website
          </a>
          <button type="button" onClick={logout}>
            <LogOut size={16} /> Đăng xuất
          </button>
        </div>
      </aside>
      <main>
        {ephemeral && (
          <p className="adm-note bad" role="alert">
            Máy chủ này không có ổ đĩa lưu bền (ví dụ Vercel). Nội dung sửa ở
            đây và tệp tải lên sẽ mất khi máy chủ khởi động lại, và website
            không nhận phiếu đăng ký. Hãy chạy website trên máy chủ có ổ đĩa
            (VPS) để dữ liệu được giữ lại.
          </p>
        )}
        {error && <p className="adm-note bad">{error}</p>}
        {tab === "dang-ky" ? (
          <Registrations />
        ) : def?.store === "db" ? (
          <RecordEditor
            key={def.key}
            def={def}
            teachers={teachers}
            onDirty={setRecordDirty}
            onSaved={def.key === "teachers" ? loadTeachers : noop}
          />
        ) : !saved ? (
          !error && <p>Đang tải nội dung…</p>
        ) : (
          def && (
            <SectionEditor
              key={def.key}
              def={def}
              draft={drafts[def.key]}
              dirty={dirty(def.key)}
              onDraft={(value) =>
                setDrafts((d) => ({ ...d, [def.key]: value }))
              }
              onSave={() => send(def.key, { value: drafts[def.key] })}
              onReset={() => send(def.key, { reset: true })}
              teachers={teachers}
            />
          )
        )}
      </main>
    </div>
  );
}
