"use client";
import { useState, useRef, useEffect, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, PhoneCall, CalendarDays, Mail, Send, Headset } from "lucide-react";
import { useSiteData } from "@/components/layout/SiteData";
import { OpenContext } from "@/components/layout/RegisterButton";

// Nút liên hệ nổi ở góc dưới bên phải.
export function ContactWidget() {
  const { site } = useSiteData();
  const register = useContext(OpenContext);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div ref={box} className="contact-widget">
      {open && (
        <div id="contact-panel" className="contact-panel">
          <div className="contact-head">
            <strong>INFIMATH hỗ trợ</strong>
            <span>Chọn cách liên hệ thuận tiện nhất cho bạn</span>
          </div>
          {site.messenger && (
            <a
              href={
                site.messenger.startsWith("http")
                  ? site.messenger
                  : "https://m.me/" + site.messenger
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <i style={{ background: "#e9f1ff", color: "#0a7cff" }}>
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.2 5.43 3.14 7.17.16.15.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.99-.88a.8.8 0 0 1 .53-.04c.91.25 1.88.39 2.9.39 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.19-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.19.69.63Z"
                  />
                </svg>
              </i>
              <span>
                <b>Chat Messenger</b>
                <small>Nhắn tin qua Facebook</small>
              </span>
            </a>
          )}
          {site.zalo && (
            <a
              href={"https://zalo.me/" + site.zalo.replace(/\D/g, "")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i style={{ background: "#0068ff", color: "white" }}>
                <b>Zalo</b>
              </i>
              <span>
                <b>Chat Zalo</b>
                <small>{site.zalo}</small>
              </span>
            </a>
          )}
          {site.phone && (
            <a href={"tel:" + site.phone.replace(/\s/g, "")}>
              <i style={{ background: "#e1f7f6", color: "#00857e" }}>
                <PhoneCall size={19} />
              </i>
              <span>
                <b>Gọi điện</b>
                <small>{site.phone}</small>
              </span>
            </a>
          )}
          {site.email && (
            <a href={"mailto:" + site.email}>
              <i style={{ background: "#fff2d7", color: "#9b590b" }}>
                <Mail size={19} />
              </i>
              <span>
                <b>Email</b>
                <small>{site.email}</small>
              </span>
            </a>
          )}
          <button
            onClick={() => {
              setOpen(false);
              register();
            }}
          >
            <i style={{ background: "#ffe9dc", color: "#ff6138" }}>
              <CalendarDays size={19} />
            </i>
            <span>
              <b>Đăng ký tư vấn</b>
              <small>Trung tâm sẽ gọi lại cho bạn</small>
            </span>
          </button>
          <Link href="/lien-he/" onClick={() => setOpen(false)}>
            <i style={{ background: "#e1f7f6", color: "#00857e" }}>
              <Send size={19} />
            </i>
            <span>
              <b>Gửi lời nhắn</b>
              <small>Trang liên hệ và hỗ trợ phụ huynh</small>
            </span>
          </Link>
        </div>
      )}
      <button
        className="contact-fab"
        aria-label={open ? "Đóng liên hệ" : "Mở liên hệ"}
        aria-expanded={open}
        aria-controls="contact-panel"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={26} /> : <Headset size={27} />}
      </button>
    </div>
  );
}
