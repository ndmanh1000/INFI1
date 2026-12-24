"use client";
import { useEffect, useRef } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { PdfPages } from "@/components/library/PdfPages";
import { viewUrl, downloadUrl, previewUrl, type Doc } from "@/lib/documents";

// Hộp thoại xem tài liệu ngay trên trang. doc rỗng thì đóng.
export function DocumentViewer({
  doc,
  onClose,
}: {
  doc: Doc | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const box = dialog.current;
    if (doc) {
      if (!box?.open) box?.showModal();
      document.body.style.overflow = "hidden";
    } else box?.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [doc]);
  // Link Google Drive nhúng bằng khung xem của Drive, tệp PDF trên web thì tự vẽ bằng pdf.js.
  const drive = doc?.url.includes("drive.google.com");
  return (
    <dialog
      ref={dialog}
      className="dialog doc-viewer"
      aria-label={doc ? doc.title : "Xem tài liệu"}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {doc && (
        <div className="doc-viewer-box">
          <header>
            <div>
              <b>{doc.title}</b>
              <small>
                Toán lớp {doc.grade} · {doc.detail}
              </small>
            </div>
            <a
              href={viewUrl(doc.url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mở trong tab mới"
              title="Mở trong tab mới"
            >
              <ExternalLink size={18} />
            </a>
            <a className="primary" href={downloadUrl(doc.url)} download>
              <Download size={18} />
              <span>Tải về</span>
            </a>
            <button type="button" onClick={onClose} aria-label="Đóng">
              <X size={20} />
            </button>
          </header>
          {drive ? (
            <iframe key={doc.url} src={previewUrl(doc.url)} title={doc.title} />
          ) : (
            <PdfPages key={doc.url} url={doc.url} />
          )}
        </div>
      )}
    </dialog>
  );
}
