// Kho tài liệu và đề luyện tập của Thư viện kiến thức.
// Mỗi dòng là một tệp học sinh có thể bấm xem ngay hoặc tải về.
// url nhận đường dẫn tệp trong public/tai-lieu/ hoặc link chia sẻ Google Drive.
export const documentKinds = ["Tài liệu", "Đề luyện tập"] as const;
export type DocumentKind = (typeof documentKinds)[number];
export type Doc = {
  grade: number;
  kind: DocumentKind;
  title: string;
  detail: string;
  url: string;
};

// Số tài liệu mỗi trang trong kho của Thư viện.
export const DOCS_PER_PAGE = 24;
// Khi kho (hoặc một cấp học) có không quá số này, trang gửi hết về trình duyệt để lọc tại chỗ cho nhanh;
// nhiều hơn thì mỗi lần lọc hoặc chuyển trang sẽ hỏi máy chủ.
export const DOCS_LOCAL = 200;

// Tài liệu mẫu, chỉ dùng để nạp lần đầu khi cơ sở dữ liệu còn trống (xem lib/records.ts).
export const documents: Doc[] = [
  {
    grade: 1,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Cộng, trừ trong phạm vi 10",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-1-phieu.pdf",
  },
  {
    grade: 1,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Các số đến 20",
    detail: "5 câu · 30 phút",
    url: "/tai-lieu/lop-1-de.pdf",
  },
  {
    grade: 2,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Cộng, trừ có nhớ trong phạm vi 100",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-2-phieu.pdf",
  },
  {
    grade: 2,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Bảng nhân, chia 2 và 5",
    detail: "5 câu · 35 phút",
    url: "/tai-lieu/lop-2-de.pdf",
  },
  {
    grade: 3,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Nhân, chia với số có một chữ số",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-3-phieu.pdf",
  },
  {
    grade: 3,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Chu vi, diện tích và bài toán rút về đơn vị",
    detail: "5 câu · 40 phút",
    url: "/tai-lieu/lop-3-de.pdf",
  },
  {
    grade: 4,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Tổng – hiệu và trung bình cộng",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-4-phieu.pdf",
  },
  {
    grade: 4,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Phân số",
    detail: "5 câu · 40 phút",
    url: "/tai-lieu/lop-4-de.pdf",
  },
  {
    grade: 5,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Số thập phân và tỉ số phần trăm",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-5-phieu.pdf",
  },
  {
    grade: 5,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Hình học và chuyển động đều",
    detail: "5 câu · 45 phút",
    url: "/tai-lieu/lop-5-de.pdf",
  },
  {
    grade: 6,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Số nguyên, ước chung và bội chung",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-6-phieu.pdf",
  },
  {
    grade: 6,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Phân số",
    detail: "5 câu · 45 phút",
    url: "/tai-lieu/lop-6-de.pdf",
  },
  {
    grade: 7,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Số hữu tỉ và tỉ lệ thức",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-7-phieu.pdf",
  },
  {
    grade: 7,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Tam giác và đa thức một biến",
    detail: "5 câu · 60 phút",
    url: "/tai-lieu/lop-7-de.pdf",
  },
  {
    grade: 8,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Hằng đẳng thức và phân tích đa thức thành nhân tử",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-8-phieu.pdf",
  },
  {
    grade: 8,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Phương trình bậc nhất, hàm số và tam giác đồng dạng",
    detail: "5 câu · 60 phút",
    url: "/tai-lieu/lop-8-de.pdf",
  },
  {
    grade: 9,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Căn bậc hai và hệ phương trình",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-9-phieu.pdf",
  },
  {
    grade: 9,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Ôn thi vào lớp 10",
    detail: "5 câu · 90 phút",
    url: "/tai-lieu/lop-9-de.pdf",
  },
  {
    grade: 10,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Tập hợp và bất phương trình bậc hai",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-10-phieu.pdf",
  },
  {
    grade: 10,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Vectơ và tọa độ trong mặt phẳng",
    detail: "5 câu · 60 phút",
    url: "/tai-lieu/lop-10-de.pdf",
  },
  {
    grade: 11,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Lượng giác",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-11-phieu.pdf",
  },
  {
    grade: 11,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Dãy số, giới hạn và đạo hàm",
    detail: "5 câu · 60 phút",
    url: "/tai-lieu/lop-11-de.pdf",
  },
  {
    grade: 12,
    kind: "Tài liệu",
    title: "Phiếu bài tập: Khảo sát hàm số",
    detail: "5 câu tự luyện",
    url: "/tai-lieu/lop-12-phieu.pdf",
  },
  {
    grade: 12,
    kind: "Đề luyện tập",
    title: "Đề luyện tập: Mũ, logarit và tích phân",
    detail: "5 câu · 60 phút",
    url: "/tai-lieu/lop-12-de.pdf",
  },
];

// Đường dẫn tải về. Với link Google Drive dạng /file/d/<id>/view thì đổi sang link tải trực tiếp.
export function downloadUrl(url: string) {
  const id = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  return id ? "https://drive.google.com/uc?export=download&id=" + id : url;
}

// Đường dẫn nhúng khung xem của Google Drive (dạng /preview) cho link Drive.
export function previewUrl(url: string) {
  const id = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  return id ? "https://drive.google.com/file/d/" + id + "/preview" : url;
}

// Đường dẫn để hộp thoại đọc nội dung tệp PDF mà không có đuôi .pdf,
// vì các trình tăng tốc tải (IDM…) chặn mọi địa chỉ kết thúc bằng .pdf.
// Tệp trong public/tai-lieu/ đi qua rewrites trong next.config.ts, tệp tải lên đi qua /tep/.
// Bản xem thử tĩnh không có hai đường này nên đọc thẳng tệp.
export function viewUrl(url: string) {
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") return url;
  const name = url.match(/^\/tai-lieu\/([^/]+)\.pdf$/)?.[1];
  if (name) return "/xem-tai-lieu/" + name + "/";
  const upload = url.match(/^\/tep\/([^/]+)\.pdf$/)?.[1];
  return upload ? "/tep/" + upload + "/" : url;
}
