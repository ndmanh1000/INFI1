"use client";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { localDemo, type RequestData } from "@/lib/enrollment";

type Receipt = Pick<
  RequestData,
  "grade" | "mode" | "classCode" | "kind" | "slot"
> & {
  status: string;
};
export function Lookup() {
  const [record, setRecord] = useState<Receipt>();
  const [err, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function find(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setRecord(undefined);
    setError("");
    setBusy(true);
    const ref = String(new FormData(e.currentTarget).get("ref"))
      .trim()
      .toUpperCase();
    try {
      let result;
      if (localDemo) {
        result = JSON.parse(localStorage.getItem("infimath:" + ref) || "null");
      } else {
        const r = await fetch("/api/dang-ky/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ref }),
        });
        if (r.status !== 404 && !r.ok) throw new Error();
        result = r.ok ? await r.json() : null;
      }
      if (!result)
        setError("Không tìm thấy đăng ký. Vui lòng kiểm tra lại mã.");
      else setRecord(result);
    } catch {
      setError("Không thể tra cứu lúc này. Vui lòng thử lại sau.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <form onSubmit={find} className="space-y-4">
        <label>
          Mã đăng ký
          <input name="ref" required maxLength={32} placeholder="INF-…" />
        </label>
        {localDemo && (
          <p className="note">
            Bản xem thử tra cứu các mã đã đăng ký trên trình duyệt này.
          </p>
        )}
        <button className="btn primary" disabled={busy}>
          <Search size={18} />
          {busy ? "Đang tra cứu…" : "Tra cứu"}
        </button>
      </form>
      {err && (
        <p role="alert" className="text-red-700">
          {err}
        </p>
      )}
      {record && (
        <div role="status" className="p-6 rounded-lg bg-[#e6f8f6] space-y-2">
          <h3>{record.status}</h3>
          <p>
            Lớp {record.grade} · {record.mode}
          </p>
          <p>
            {record.kind === "test"
              ? "Test năng lực · " + record.slot
              : record.classCode
                ? "Mã lớp " + record.classCode
                : "Nhờ tư vấn chọn lớp"}
          </p>
        </div>
      )}
    </div>
  );
}
