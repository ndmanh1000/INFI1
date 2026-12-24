import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="INFIMATH – Trang chủ">
      <img
        className="brand"
        src="/logo.svg"
        width={206}
        height={49}
        alt="INFIMATH"
      />
    </Link>
  );
}
