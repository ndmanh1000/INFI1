"use client";
import { useState, type FormEvent } from "react";
import { Check, Send, CircleCheck, Search, Copy } from "lucide-react";
import { formats, schedules, courses } from "@/lib/content";
import { localDemo, validate, type RequestData } from "@/lib/enrollment";

type Receipt = Pick<RequestData, "grade" | "mode" | "classCode"> & {
  status: string;
};
export function Registration({ code = "" }: { code?: string }) {
  const selected = schedules.find((s) => s.code === code);
  const [grade, setGrade] = useState(String(selected?.grade || ""));
  const [mode, setMode] = useState<string>(selected?.mode || formats[0]);
  const [classCode, setCode] = useState(code);
  const [receipt, setReceipt] = useState("");
  const [err, setError] = useState("");
  const [copied, copy] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const form = {
      name: String(data.get("name")),
      phone: String(data.get("phone")),
      note: String(data.get("note")),
      grade,
      mode,
      classCode,
      consent: data.has("consent"),
    };
    const error = validate(form);
    if (error) {
      setError(error);
      return;
    }
    setError("");
    setBusy(true);
    try {
      if (localDemo) {
        const ref = "INF-" + crypto.randomUUID().slice(0, 8).toUpperCase();
        localStorage.setItem(
          "infimath:" + ref,
          JSON.stringify({ grade, mode, classCode, status: "Đã lưu bản thử" }),
        );
        setReceipt(ref);
      } else {
        const res = await fetch("/api/dang-ky/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const obj = await res.json();
        if (!res.ok) {
          setError(obj.error || "Không thể gửi yêu cầu.");
          return;
        }
        setReceipt(obj.ref);
      }
    } catch {
      setError("Không thể lưu đăng ký. Vui lòng kiểm tra kết nối và thử lại.");
    } finally {
      setBusy(false);
    }
  }
  if (receipt)
    return (
      <div className="py-6 text-center space-y-5" role="status">
        <CircleCheck className="mx-auto text-teal-600" size={52} />
        <h3>{localDemo ? "Đã lưu bản thử" : "Đã nhận yêu cầu tư vấn"}</h3>
        <p>
          Lưu mã này để tra cứu đăng ký
          {localDemo ? " trên trình duyệt này" : ""}.
        </p>
        <button
          className="inline-flex gap-3 justify-center items-center text-lg font-bold bg-teal-50 rounded-xl px-3 py-3"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(receipt);
              copy(true);
            } catch {
              setError("Vui lòng sao chép mã thủ công.");
            }
          }}
        >
          {receipt}
          {copied ? <Check size={19} /> : <Copy size={19} />}
        </button>
        {err && <p>{err}</p>}
        <div>
          <a href="/tra-cuu/" className="text-link">
            Tra cứu đăng ký
          </a>
        </div>
      </div>
    );
  return (
    <form onSubmit={submit} className="form-grid">
      <label>
        Họ tên phụ huynh
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={90}
          placeholder="Nguyễn Minh An"
        />
      </label>
      <label>
        Số điện thoại
        <input
          name="phone"
          required
          type="tel"
          maxLength={22}
          autoComplete="tel"
          placeholder="Số điện thoại liên hệ"
        />
      </label>
      <label>
        Khối lớp
        <select
          required
          value={grade}
          onChange={(e) => {
            setGrade(e.target.value);
            setCode("");
          }}
        >
          <option value="">Chọn khối lớp</option>
          {Array.from({ length: 12 }, (_, i) => (
            <option value={i + 1} key={i}>
              Lớp {i + 1}
            </option>
          ))}
        </select>
      </label>
      <label>
        Hình thức học
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setCode("");
          }}
        >
          {formats.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="col-span-full">
        Lớp quan tâm
        <select
          disabled={!grade}
          value={classCode}
          onChange={(e) => setCode(e.target.value)}
        >
          <option value="">Nhờ tư vấn chọn lớp</option>
          {schedules
            .filter((s) => String(s.grade) === grade && s.mode === mode)
            .map((s) => (
              <option value={s.code} key={s.code}>
                {courses.find((c) => c.slug === s.slug)?.title} · {s.code} ·{" "}
                {s.days}
              </option>
            ))}
        </select>
      </label>
      <label className="col-span-full">
        Lời nhắn (không bắt buộc)
        <textarea
          name="note"
          rows={2}
          maxLength={500}
          placeholder="Mục tiêu học tập của con…"
        />
      </label>
      {localDemo && (
        <p className="note col-span-full">
          Bản xem thử chỉ lưu mã và thông tin lớp trên thiết bị này. Họ tên và
          số điện thoại không được gửi đi.
        </p>
      )}
      <label className="col-span-full flex gap-2 items-start !font-normal">
        <input type="checkbox" name="consent" required />
        Tôi đồng ý để INFIMATH liên hệ tư vấn lớp học.
      </label>
      {err && (
        <p className="col-span-full text-red-700" role="alert">
          {err}
        </p>
      )}
      <button disabled={busy} className="btn primary col-span-full">
        <Send size={18} />
        {busy ? "Đang gửi…" : "Đăng ký tư vấn"}
      </button>
    </form>
  );
}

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
        <div role="status" className="p-6 rounded-2xl bg-teal-50 space-y-2">
          <h3>{record.status}</h3>
          <p>
            Lớp {record.grade} · {record.mode}
          </p>
          <p>
            {record.classCode
              ? "Mã lớp " + record.classCode
              : "Nhờ tư vấn chọn lớp"}
          </p>
        </div>
      )}
    </div>
  );
}
