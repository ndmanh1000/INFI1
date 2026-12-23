"use client";
import {
  useState,
  useRef,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  PhoneCall,
  CalendarDays,
  ClipboardCheck,
  ChevronDown,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Files,
} from "lucide-react";
import { courses, posts, sheets, site, teachers } from "@/lib/content";
import { Registration } from "./Registration";

const OpenContext = createContext<(code?: string) => void>(() => {});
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
const links = [
  { title: "Trang chủ", url: "/" },
  {
    title: "Giới thiệu",
    url: "/gioi-thieu/",
    items: [
      ["Về INFIMATH", "/gioi-thieu/"],
      ["Đội ngũ giáo viên", "/gioi-thieu/#giao-vien"],
      ["Liên hệ", "/lien-he/"],
    ],
  },
  {
    title: "Khóa học",
    url: "/khoa-hoc/",
    items: [
      ["Tất cả khóa học", "/khoa-hoc/"],
      ...courses.map((c) => [c.title, "/khoa-hoc/" + c.slug + "/"]),
      ["Lớp học trực tuyến", "/lich-khai-giang/?mode=online"],
      ["Lịch khai giảng", "/lich-khai-giang/"],
    ],
  },
  { title: "Bảng vàng", url: "/bang-vang/" },
  { title: "Tin tức", url: "/tin-tuc/" },
  { title: "Thư viện", url: "/thu-vien/" },
  { title: "Tra cứu", url: "/tra-cuu/" },
];
const index = [
  ...courses.map((c) => ({
    type: "Khóa học",
    title: c.title,
    url: "/khoa-hoc/" + c.slug + "/",
    extra: c.grades.map((g) => "lớp " + g).join(" "),
  })),
  ...posts.map((p) => ({
    type: "Tin tức",
    title: p.title,
    url: "/tin-tuc/" + p.slug + "/",
    extra: p.category,
  })),
  ...sheets.map((p) => ({
    type: "Tài liệu",
    title: p.title + " · Lớp " + p.grade,
    url: p.href,
    extra: "bài tập",
  })),
  ...teachers.map((p) => ({
    type: "Giáo viên",
    title: p.name,
    url: "/gioi-thieu/#giao-vien",
    extra: p.subject,
  })),
  ...[
    ...links.slice(1),
    { url: "/lich-khai-giang/", title: "Lịch khai giảng" },
    { url: "/lien-he/", title: "Liên hệ" },
  ].map((p) => ({ ...p, type: "Chuyên mục", extra: "" })),
];
function norm(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .trim();
}
function Finder({ close }: { close: () => void }) {
  const [term, set] = useState("");
  const filtered = term.trim()
    ? index.filter((x) =>
        norm(x.title + " " + x.type + " " + x.extra).includes(norm(term)),
      )
    : index.slice(0, 5);
  return (
    <div>
      <label className="block">
        Nhập từ khóa
        <input
          autoFocus
          autoComplete="off"
          type="search"
          placeholder="Tên khóa học, khối lớp, tài liệu…"
          value={term}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="mt-5 max-h-[48vh] overflow-auto">
        {!filtered.length ? (
          <p>Chưa có kết quả. Thử tìm “lớp 6” hoặc “phân số”.</p>
        ) : (
          filtered.map((p) => (
            <a
              key={p.title}
              href={p.url}
              onClick={close}
              className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 hover:text-teal-700 font-semibold"
            >
              {p.title}
              <small className="text-slate-500 whitespace-nowrap font-normal">
                {p.type}
              </small>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
function Logo() {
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
export default function Frame({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState("");
  const [modal, show] = useState("");
  const [code, setCode] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  function reset() {
    setMenu(false);
    setOpen("");
  }
  const register = (v = "") => {
    reset();
    setCode(v);
    show("Đăng ký tư vấn");
  };
  useEffect(() => {
    reset();
    show("");
  }, [path]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) reset();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") reset();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    const box = dialog.current;
    if (modal) {
      box?.showModal();
      box?.querySelector("input")?.focus({ preventScroll: true });
      document.body.style.overflow = "hidden";
    } else box?.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);
  return (
    <OpenContext.Provider value={register}>
      <a className="skip" href="#noi-dung">
        Đến nội dung
      </a>
      <header ref={header} className="site-head">
        <div className="wrap header-row">
          <div onClick={reset}>
            <Logo />
          </div>
          <nav
            aria-label="Điều hướng chính"
            className={menu ? "main-nav expanded" : "main-nav"}
          >
            {links.map((item) => (
              <div
                className="nav-item"
                key={item.title}
                onMouseEnter={() => {
                  if (
                    matchMedia("(hover: hover) and (min-width: 1111px)").matches
                  )
                    setOpen(item.title);
                }}
                onMouseLeave={() => {
                  if (
                    matchMedia("(hover: hover) and (min-width: 1111px)").matches
                  )
                    setOpen("");
                }}
              >
                <div
                  className={
                    "nav-line " +
                    ((
                      item.url === "/"
                        ? path === "/"
                        : path.startsWith(item.url)
                    )
                      ? "current"
                      : "")
                  }
                >
                  <Link onClick={reset} href={item.url}>
                    {item.title}
                  </Link>
                  {item.items && (
                    <button
                      aria-expanded={open === item.title}
                      aria-label={"Mở mục " + item.title}
                      onClick={() =>
                        setOpen(
                          open === item.title &&
                            !matchMedia(
                              "(hover: hover) and (min-width: 1111px)",
                            ).matches
                            ? ""
                            : item.title,
                        )
                      }
                    >
                      <ChevronDown size={15} />
                    </button>
                  )}
                </div>
                {item.items && open === item.title && (
                  <div className="dropdown">
                    {item.items.map(([label, url]) => (
                      <Link onClick={reset} key={url} href={url}>
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              className="only-mobile py-3 font-semibold"
              href="/lien-he/"
              onClick={reset}
            >
              Liên hệ
            </Link>
          </nav>
          <div className="head-tools">
            <button
              className="search-toggle"
              aria-label="Tìm kiếm"
              onClick={() => {
                reset();
                show("Tìm kiếm");
              }}
            >
              <Search size={22} strokeWidth={2.1} />
            </button>
            <Register />
            <button
              aria-label={menu ? "Đóng menu" : "Mở menu"}
              className="only-mobile"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="noi-dung">{children}</main>
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Logo />
              <p className="mt-3 font-semibold text-lg">{site.slogan}</p>
              <p className="mt-3">
                Lớp Toán tại trung tâm và trực tuyến cho học sinh từ lớp 1 đến
                lớp 12.
              </p>
            </div>
            <div>
              <h3>Về INFIMATH</h3>
              <Link href="/gioi-thieu/">Giới thiệu</Link>
              <Link href="/gioi-thieu/#giao-vien">Đội ngũ giáo viên</Link>
              <Link href="/bang-vang/">Bảng vàng</Link>
              <Link href="/tin-tuc/">Tin tức</Link>
            </div>
            <div>
              <h3>Góc học tập</h3>
              <Link href="/khoa-hoc/">
                <GraduationCap />
                Khóa học
              </Link>
              <Link href="/lich-khai-giang/">
                <CalendarDays />
                Lịch khai giảng
              </Link>
              <Link href="/thu-vien/">
                <Files />
                Thư viện tài liệu
              </Link>
              <Link href="/tra-cuu/">
                <ClipboardCheck />
                Tra cứu đăng ký
              </Link>
            </div>
            <div>
              <h3>Liên hệ</h3>
              {site.phone && (
                <a href={"tel:" + site.phone}>
                  <PhoneCall />
                  {site.phone}
                </a>
              )}
              {site.email && (
                <a href={"mailto:" + site.email}>
                  <Mail />
                  {site.email}
                </a>
              )}
              {site.address && (
                <p>
                  <MapPin />
                  {site.address}
                </p>
              )}
              <Link href="/lien-he/">
                <MessageCircle />
                Hỗ trợ phụ huynh
              </Link>
              <Register className="btn primary mt-4" />
            </div>
          </div>
          <div className="bottom-row">
            <span>© 2026 INFIMATH</span>
            {site.demo && (
              <span>
                Website mẫu · Hình ảnh, thông tin lớp và nhân sự mang tính minh
                họa.
              </span>
            )}
          </div>
        </div>
      </footer>
      <dialog
        aria-label={modal}
        ref={dialog}
        className="dialog"
        onClose={() => show("")}
        onClick={(e) => {
          if (e.target === e.currentTarget) show("");
        }}
      >
        {modal && (
          <div className="p-6 sm:p-9">
            <div className="flex justify-between items-center gap-3 mb-6">
              <h2 className="!text-2xl">{modal}</h2>
              <button
                className="rounded-full p-2 bg-slate-100"
                onClick={() => show("")}
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>
            {modal === "Tìm kiếm" ? (
              <Finder close={() => show("")} />
            ) : (
              <Registration code={code} />
            )}
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}
