import Link from "next/link";
export const metadata = { title: "Không tìm thấy trang" };
export default function NotFound() {
  return (
    <section className="wrap section text-center space-y-7">
      <h1 className="text-3xl">Không tìm thấy trang</h1>
      <Link href="/" className="btn primary">
        Về trang chủ
      </Link>
    </section>
  );
}
