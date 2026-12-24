"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, LoaderCircle } from "lucide-react";
import { viewUrl } from "@/lib/documents";

// Vẽ từng trang PDF lên canvas bằng pdf.js, nên xem được ngay trong trang
// kể cả khi trình duyệt không có trình xem PDF hoặc được đặt là "tải PDF về".
export function PdfPages({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "done" | "error">("loading");
  useEffect(() => {
    let stopped = false;
    let close = () => {};
    const holder = box.current!;
    (async () => {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();
      // Tự tải tệp về bộ nhớ qua đường dẫn xem (không có đuôi .pdf) rồi mới đưa cho pdf.js.
      const res = await fetch(viewUrl(url));
      const data = res.ok ? await res.arrayBuffer() : new ArrayBuffer(0);
      if (!data.byteLength) throw new Error("empty");
      const task = pdfjs.getDocument({ data });
      close = () => void task.destroy();
      const pdf = await task.promise;
      const width = Math.min(holder.clientWidth, 900);
      const ratio = Math.min(devicePixelRatio || 1, 2);
      for (let n = 1; n <= pdf.numPages && !stopped; n++) {
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: (width / base.width) * ratio,
        });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", "Trang " + n);
        await page.render({
          canvas,
          canvasContext: canvas.getContext("2d")!,
          viewport,
        }).promise;
        if (stopped) return;
        holder.append(canvas);
        setState("done");
      }
    })().catch(() => {
      if (!stopped) setState("error");
    });
    return () => {
      stopped = true;
      close();
      holder.replaceChildren();
    };
  }, [url]);
  return (
    <div className="pdf-pages">
      {state === "loading" && (
        <p className="pdf-status" role="status">
          <LoaderCircle className="spin" size={22} />
          Đang mở tài liệu…
        </p>
      )}
      {state === "error" && (
        <p className="pdf-status" role="alert">
          Không mở được tài liệu ở đây.
          <a
            className="text-link"
            href={viewUrl(url)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mở ở tab mới <ExternalLink size={16} />
          </a>
        </p>
      )}
      <div ref={box} />
    </div>
  );
}
