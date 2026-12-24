import { Download, Eye, FileText } from "lucide-react";
import { downloadUrl, type Doc } from "@/lib/documents";

// Một dòng tài liệu: tên, loại và hai nút Xem / Tải về. Xem mở hộp thoại ngay trên trang.
export function DocumentRow({ doc, onView }: { doc: Doc; onView: () => void }) {
  return (
    <li className="doc-row">
      <FileText size={26} strokeWidth={1.6} />
      <div>
        <b>{doc.title}</b>
        <small>
          <span className={doc.kind === "Đề luyện tập" ? "tag test" : "tag"}>
            {doc.kind}
          </span>
          {doc.detail} · PDF
        </small>
      </div>
      <div className="doc-actions">
        <button
          type="button"
          onClick={onView}
          aria-haspopup="dialog"
          aria-label={"Xem " + doc.title + ", lớp " + doc.grade}
        >
          <Eye size={18} />
          Xem
        </button>
        <a
          href={downloadUrl(doc.url)}
          download
          aria-label={"Tải về " + doc.title + ", lớp " + doc.grade}
        >
          <Download size={18} />
          Tải về
        </a>
      </div>
    </li>
  );
}
