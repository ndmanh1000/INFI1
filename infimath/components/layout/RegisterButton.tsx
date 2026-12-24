"use client";
import { createContext, useContext, type ReactNode } from "react";
import { PhoneCall } from "lucide-react";

// Nút mở phiếu đăng ký tư vấn. Frame cung cấp hàm mở qua OpenContext.
export const OpenContext = createContext<(code?: string) => void>(() => {});
export function Register({
  code = "",
  className = "btn orange",
  children,
}: {
  code?: string;
  className?: string;
  children?: ReactNode;
}) {
  const open = useContext(OpenContext);
  return (
    <button className={className} onClick={() => open(code)}>
      {children ?? (
        <>
          <PhoneCall size={18} />
          Đăng ký tư vấn
        </>
      )}
    </button>
  );
}
