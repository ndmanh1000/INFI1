"use client";
import { useState, type FormEvent } from "react";
import { Send, Check, CircleCheck, Copy } from "lucide-react";
import { formats } from "@/lib/content";
import { useSiteData } from "@/components/layout/SiteData";
import { localDemo, validate } from "@/lib/enrollment";

// kind="test" dùng cho trang Đăng ký test năng lực, mặc định là phiếu tư vấn.
export function Registration({
  code = "",
  kind = "",
}: {
  code?: string;
  kind?: "" | "test";
}) {
  const { schedules, testSessions } = useSiteData();
  const test = kind === "test";
  const selected = schedules.find((s) => s.code === code);
  const [grade, setGrade] = useState(String(selected?.grade || ""));
  const [mode, setMode] = useState<string>(selected?.mode || formats[0]);
  const [classCode, setCode] = useState(code);
  const [slot, setSlot] = useState("");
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
      classCode: test ? "" : classCode,
      consent: data.has("consent"),
      ...(test ? { kind, student: String(data.get("student")), slot } : {}),
    };
    const error = validate(form, { schedules, testSessions });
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
          JSON.stringify({
            grade,
            mode,
            classCode: form.classCode,
            kind,
            slot,
            status: "Đã lưu bản thử",
          }),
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
        <CircleCheck className="mx-auto text-jade" size={52} />
        <h3>
          {localDemo
            ? "Đã lưu bản thử"
            : test
              ? "Đã nhận đăng ký test năng lực"
              : "Đã nhận yêu cầu tư vấn"}
        </h3>
        {test && <p>Đợt test: {slot}. Trung tâm sẽ gọi điện xác nhận lịch.</p>}
        <p>
          Lưu mã này để tra cứu đăng ký
          {localDemo ? " trên trình duyệt này" : ""}.
        </p>
        <button
          className="inline-flex gap-3 justify-center items-center text-lg font-bold bg-[#e6f8f6] rounded-md px-3 py-3"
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
      <label className={test ? "col-span-full" : ""}>
        Họ tên phụ huynh
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={90}
          placeholder="Nguyễn Minh An"
        />
      </label>
      {test && (
        <label className="col-span-full">
          Họ tên học sinh
          <input
            name="student"
            required
            maxLength={90}
            placeholder="Nguyễn Gia Bảo"
          />
        </label>
      )}
      <label className={test ? "col-span-full" : ""}>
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
        {test ? "Con đang học lớp" : "Khối lớp"}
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
        {test ? "Hình thức test" : "Hình thức học"}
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
      {test ? (
        <label className="col-span-full">
          Đợt test mong muốn
          <select
            required
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
          >
            <option value="">Chọn đợt test</option>
            {testSessions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      ) : (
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
                  {s.name} · {s.code} · {s.days}
                </option>
              ))}
          </select>
        </label>
      )}
      <label className="col-span-full">
        Lời nhắn (không bắt buộc)
        <textarea
          name="note"
          rows={2}
          maxLength={500}
          placeholder={
            test
              ? "Điểm Toán gần đây, mục tiêu của con…"
              : "Mục tiêu học tập của con…"
          }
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
        Tôi đồng ý để INFIMATH liên hệ{" "}
        {test ? "xác nhận lịch test" : "tư vấn lớp học"} theo{" "}
        <a className="underline" href="/chinh-sach-bao-mat/" target="_blank">
          Chính sách bảo mật
        </a>
        .
      </label>
      {err && (
        <p className="col-span-full text-red-700" role="alert">
          {err}
        </p>
      )}
      <button disabled={busy} className="btn primary col-span-full">
        <Send size={18} />
        {busy ? "Đang gửi…" : test ? "Đăng ký test năng lực" : "Đăng ký tư vấn"}
      </button>
    </form>
  );
}
