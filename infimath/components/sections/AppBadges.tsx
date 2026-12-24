"use client";
import { Smartphone } from "lucide-react";
import { useSiteData } from "@/components/layout/SiteData";

// Nút tải App trên hai kho ứng dụng.
export function AppBadges() {
  const { site } = useSiteData();
  const stores = [
    ["App Store", "iPhone, iPad", site.appStore],
    ["Google Play", "Điện thoại, máy tính bảng Android", site.googlePlay],
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {stores.map(([name, device, url]) =>
        url ? (
          <a
            key={name}
            className="store"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Smartphone />
            <span>
              <small>Tải trên</small>
              <b>{name}</b>
            </span>
          </a>
        ) : (
          <span key={name} className="store off" title={device}>
            <Smartphone />
            <span>
              <small>Sắp ra mắt trên</small>
              <b>{name}</b>
            </span>
          </span>
        ),
      )}
    </div>
  );
}
