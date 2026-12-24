// Dữ liệu có cấu trúc (schema.org) để công cụ tìm kiếm hiểu nội dung trang.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Thoát dấu < để nội dung do người quản trị nhập không đóng được thẻ script.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
