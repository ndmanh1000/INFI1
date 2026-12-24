"use client";
import { useEffect, useState } from "react";
import { Download, RefreshCw, Trash2 } from "lucide-react";
import { call, json } from "@/components/admin/api";

type Row = Record<string, string | null>;
const columns: [string, string][] = [
  ["created", "Thời gian"],
  ["ref", "Mã"],
  ["name", "Phụ huynh"],
  ["phone", "Điện thoại"],
  ["student", "Học sinh"],
  ["grade", "Lớp"],
  ["mode", "Hình thức"],
  ["classCode", "Mã lớp"],
  ["slot", "Đợt test"],
  ["note", "Lời nhắn"],
];

// Danh sách đăng ký tư vấn và đăng ký test năng lực.
export function Registrations() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [kind, setKind] = useState("");
  const [term, setTerm] = useState("");
  const [error, setError] = useState("");
  async function load() {
    setError("");
    try {
      const data = await call<{ rows: Row[]; statuses: string[] }>("dang-ky");
      setRows(data.rows);
      setStatuses(data.statuses);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function setStatus(ref: string, status: string) {
    try {
      await call("dang-ky", json("PATCH", { ref, status }));
      setRows((r) => r && r.map((x) => (x.ref === ref ? { ...x, status } : x)));
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function remove(ref: string, name: string | null) {
    if (
      !confirm(
        "Xóa hẳn phiếu " +
          ref +
          " của " +
          (name || "người gửi") +
          "? Không khôi phục được.",
      )
    )
      return;
    try {
      await call("dang-ky", json("DELETE", { ref }));
      setRows((r) => r && r.filter((x) => x.ref !== ref));
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const shown = (rows ?? []).filter(
    (r) =>
      (!kind || (kind === "test") === (r.kind === "test")) &&
      (!term ||
        Object.values(r).join(" ").toLowerCase().includes(term.toLowerCase())),
  );
  function exportCsv() {
    // Ô bắt đầu bằng = + - @ bị Excel chạy như công thức, nên thêm dấu nháy đơn để nó chỉ là chữ.
    const cell = (v: string | null) => {
      const s = String(v ?? "");
      return (
        '"' + (/^[=+\-@\t\r]/.test(s) ? "'" + s : s).replaceAll('"', '""') + '"'
      );
    };
    const lines = [
      [...columns.map((c) => c[1]), "Loại", "Trạng thái"].map(cell).join(","),
      ...shown.map((r) =>
        [
          ...columns.map((c) => r[c[0]]),
          r.kind === "test" ? "Test năng lực" : "Tư vấn",
          r.status,
        ]
          .map(cell)
          .join(","),
      ),
    ];
    const url = URL.createObjectURL(
      new Blob(["\ufeff" + lines.join("\r\n")], {
        type: "text/csv;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "dang-ky-infimath.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section className="adm-section">
      <header>
        <div>
          <h1>Đăng ký</h1>
          <p>
            Phiếu đăng ký tư vấn và đăng ký test năng lực gửi từ website, mới
            nhất ở trên.
          </p>
        </div>
        <div className="adm-actions">
          <button type="button" className="adm-btn" onClick={load}>
            <RefreshCw size={16} /> Tải lại
          </button>
          <button
            type="button"
            className="adm-btn"
            onClick={exportCsv}
            disabled={!shown.length}
          >
            <Download size={16} /> Xuất CSV
          </button>
        </div>
      </header>
      {error && <p className="adm-note bad">{error}</p>}
      <div className="adm-filter">
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value)}
          aria-label="Loại đăng ký"
        >
          <option value="">Tất cả</option>
          <option value="tu-van">Tư vấn</option>
          <option value="test">Test năng lực</option>
        </select>
        <input
          type="search"
          placeholder="Tìm theo tên, số điện thoại, mã…"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <span>{rows ? shown.length + " đăng ký" : "Đang tải…"}</span>
      </div>
      <div className="adm-table">
        <table>
          <thead>
            <tr>
              <th>Trạng thái</th>
              <th>Loại</th>
              {columns.map(([k, label]) => (
                <th key={k}>{label}</th>
              ))}
              <th aria-label="Xóa" />
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.ref}>
                <td>
                  <select
                    value={r.status ?? ""}
                    onChange={(e) => setStatus(r.ref!, e.target.value)}
                    aria-label={"Trạng thái của " + r.ref}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td>{r.kind === "test" ? "Test" : "Tư vấn"}</td>
                {columns.map(([k]) => (
                  <td key={k}>{r[k]}</td>
                ))}
                <td>
                  <button
                    type="button"
                    className="adm-btn danger"
                    aria-label={"Xóa phiếu " + r.ref}
                    title="Xóa phiếu này"
                    onClick={() => remove(r.ref!, r.name)}
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows && !shown.length && <p>Chưa có đăng ký nào.</p>}
      </div>
    </section>
  );
}
