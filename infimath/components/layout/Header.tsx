"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { DESKTOP, links } from "@/lib/menu";
import { Logo } from "@/components/layout/Logo";
import { Register } from "@/components/layout/RegisterButton";

// Thanh đầu trang: logo, menu chính (kèm menu con) và các nút công cụ.
export function Header({ onSearch }: { onSearch: () => void }) {
  const path = usePathname() ?? "/";
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState("");
  const header = useRef<HTMLElement>(null);
  function reset() {
    setMenu(false);
    setOpen("");
  }
  useEffect(() => {
    reset();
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
    // Đổ bóng header và thanh tiến độ đọc trang khi cuộn.
    const head = header.current;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      head?.toggleAttribute("data-scrolled", scrollY > 8);
      head?.style.setProperty(
        "--progress",
        String(max > 0 ? Math.min(scrollY / max, 1) : 0),
      );
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);
  return (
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
                if (matchMedia(DESKTOP).matches) setOpen(item.title);
              }}
              onMouseLeave={() => {
                if (matchMedia(DESKTOP).matches) setOpen("");
              }}
            >
              <div
                className={
                  "nav-line " + (path.startsWith(item.url) ? "current" : "")
                }
              >
                <Link onClick={reset} href={item.url}>
                  {item.title}
                </Link>
                {(item.items || item.groups) && (
                  <button
                    aria-expanded={open === item.title}
                    aria-label={"Mở mục " + item.title}
                    onClick={() =>
                      setOpen(
                        open === item.title && !matchMedia(DESKTOP).matches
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
              {item.groups && open === item.title && (
                <div className="dropdown mega">
                  {item.groups.map((group) => (
                    <div key={group.url}>
                      <Link onClick={reset} href={group.url}>
                        {group.title}
                      </Link>
                      {group.items.map(([label, url]) => (
                        <Link onClick={reset} key={url} href={url}>
                          {label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="head-tools">
          <button
            className="search-toggle"
            aria-label="Tìm kiếm"
            onClick={() => {
              reset();
              onSearch();
            }}
          >
            <Search size={22} strokeWidth={2.1} />
          </button>
          <span className="contents" onClick={reset}>
            <Register />
          </span>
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
  );
}
