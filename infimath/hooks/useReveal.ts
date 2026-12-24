import { useEffect } from "react";

// Các khối sẽ trượt nhẹ lên và hiện dần khi cuộn tới.
const REVEAL =
  ".section-head, .level, .faculty > *, .stories > *, .about-grid > *, .info-card, .grade-card, .term, .steps > li, .class-row, .banner, .honor-band .wrap > *, .app-band .wrap > *, .profile > *, .form-box, .facts > li, .faq details, .files, .course-detail > *, .feature-main, .feature-side > *, .news-row, .test-aside, .split-text, .app-copy, .phone-stage, .app-features-head, .app-features li, .app-install-head, .app-install li, .test-summary li, .test-facts > div, .test-dates li, .test-process li";

// Gắn hiệu ứng hiện dần cho các khối trong <main> mỗi khi đổi trang.
export function useReveal(path: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          seen.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const items = [
      ...document.querySelectorAll<HTMLElement>("main " + REVEAL),
    ].filter((el) => {
      // Phần đã nằm trong màn hình lúc mở trang thì giữ nguyên, tránh chớp.
      const box = el.getBoundingClientRect();
      return box.top > innerHeight * 0.92 && !el.closest(".reveal");
    });
    items.forEach((el) => {
      const order = [...(el.parentElement?.children || [])].indexOf(el);
      el.style.setProperty("--delay", Math.min(order, 5) * 70 + "ms");
      el.classList.add("reveal");
      seen.observe(el);
    });
    return () => {
      seen.disconnect();
      items.forEach((el) => el.classList.remove("reveal", "in"));
    };
  }, [path]);
}
