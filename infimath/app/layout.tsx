import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./globals.css";
import Frame from "@/components/layout/Frame";
import { all } from "@/lib/records";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_DESC, SITE_NAME, abs, pageMeta, siteUrl } from "@/lib/seo";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  // Các trang con tự đặt canonical và thẻ chia sẻ qua pageMeta (lib/seo.ts).
  ...pageMeta({ description: DEFAULT_DESC, path: "/" }),
  alternates: undefined,
  metadataBase: new URL(siteUrl),
  title: {
    default: "INFIMATH – Tư duy không giới hạn",
    template: "%s | INFIMATH",
  },
  applicationName: SITE_NAME,
  icons: { icon: { url: "/icon.svg", type: "image/svg+xml" } },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#123D46" };
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const c = await getContent();
  const data = {
    site: c.site,
    banners: c.banners,
    schedules: all("schedules"),
    testSessions: c.testSessions,
  };
  const { site } = c;
  // Thông tin trung tâm cho công cụ tìm kiếm. Khi còn là dữ liệu mẫu thì không đưa số điện thoại, địa chỉ vào.
  const org = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": siteUrl + "/#org",
    name: site.name,
    slogan: site.slogan,
    url: siteUrl + "/",
    logo: abs("/logo.svg"),
    image: abs("/og.jpg"),
    description: DEFAULT_DESC,
    ...(site.demo
      ? {}
      : {
          ...(site.phone ? { telephone: site.phone } : {}),
          ...(site.email ? { email: site.email } : {}),
          ...(site.address
            ? {
                address: {
                  "@type": "PostalAddress",
                  streetAddress: site.address,
                  addressCountry: "VN",
                },
              }
            : {}),
        }),
  };
  return (
    <html lang="vi">
      <body>
        <JsonLd data={org} />
        <Frame data={data}>{children}</Frame>
      </body>
    </html>
  );
}
