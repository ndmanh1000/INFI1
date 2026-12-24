"use client";
import { useState, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useReveal } from "@/hooks/useReveal";
import { Registration } from "@/components/forms/Registration";
import { ContactWidget } from "@/components/layout/ContactWidget";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Modal } from "@/components/layout/Modal";
import { OpenContext } from "@/components/layout/RegisterButton";
import { SearchBox } from "@/components/layout/SearchBox";
import { SiteDataProvider, type SiteData } from "@/components/layout/SiteData";

// Khung chung của mọi trang: đầu trang, nội dung, chân trang, nút liên hệ và hộp thoại.
export default function Frame({
  data,
  children,
}: {
  data: SiteData;
  children: ReactNode;
}) {
  const path = usePathname() ?? "/";
  const [modal, show] = useState("");
  const [code, setCode] = useState("");
  useReveal(path);
  useEffect(() => {
    show("");
  }, [path]);
  const register = (v = "") => {
    setCode(v);
    show("Đăng ký tư vấn");
  };
  // Trang quản trị có giao diện riêng, không dùng đầu trang và chân trang của website.
  if (path.startsWith("/quan-tri")) return <>{children}</>;
  return (
    <SiteDataProvider data={data}>
      <OpenContext.Provider value={register}>
        <a className="skip" href="#noi-dung">
          Đến nội dung
        </a>
        <Header onSearch={() => show("Tìm kiếm")} />
        <main id="noi-dung">{children}</main>
        <Footer />
        <ContactWidget />
        <Modal title={modal} onClose={() => show("")}>
          {modal === "Tìm kiếm" ? (
            <SearchBox close={() => show("")} />
          ) : (
            <Registration code={code} />
          )}
        </Modal>
      </OpenContext.Provider>
    </SiteDataProvider>
  );
}
