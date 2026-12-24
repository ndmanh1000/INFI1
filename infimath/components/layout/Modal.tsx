"use client";
import { useRef, useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

// Hộp thoại dùng chung. Mở khi có title, đóng khi title rỗng.
export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const box = dialog.current;
    if (title) {
      box?.showModal();
      box?.querySelector("input")?.focus({ preventScroll: true });
      document.body.style.overflow = "hidden";
    } else box?.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [title]);
  return (
    <dialog
      aria-label={title}
      ref={dialog}
      className="dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {title && (
        <div className="p-6 sm:p-9">
          <div className="flex justify-between items-center gap-3 mb-6">
            <h2 className="!text-2xl">{title}</h2>
            <button
              className="rounded-full p-2 bg-slate-100"
              onClick={onClose}
              aria-label="Đóng"
            >
              <X size={20} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
