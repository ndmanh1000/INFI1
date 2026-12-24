# INFIMATH · Tư duy không giới hạn

Website tiếng Việt cho trung tâm Toán. Mã nguồn dùng Next.js 16, React 19, TypeScript, Tailwind CSS 4, Be Vietnam Pro và Lucide. Logo INFIMATH mẫu 01 cùng ảnh WebP và tài liệu PDF được đóng gói sẵn.

## Chạy nhanh

Cài Node.js 24 LTS kèm npm. Giải nén tệp ZIP, mở PowerShell hoặc Terminal trong thư mục chứa package.json. Chạy lần lượt các lệnh sau.

```sh
npm ci
npm run dev
```

Mở [localhost:3000](http://localhost:3000). Nhấn Ctrl+C để dừng. Lần đầu cài đặt cần Internet để tải các gói từ npm.

Nếu PowerShell chặn tệp npm.ps1, dùng npm.cmd thay cho npm, chẳng hạn `npm.cmd ci` và `npm.cmd run dev`.

## Kiểm tra và chạy bản phát hành

```sh
npm run check
npm run build
npm run test:api
npm start
```

Bài kiểm tra API chạy sau khi build với cơ sở dữ liệu tạm. Có thể đặt cổng khác bằng `npm start -- -p 4000`.

## Trang quản trị

Mở `/quan-tri/` để sửa nội dung website mà không cần đụng vào code.

1. Sao chép `.env.example` thành `.env.local`, đặt `ADMIN_PASSWORD` (ít nhất 8 ký tự) rồi khởi động lại máy chủ.
2. Vào `/quan-tri/`, nhập mật khẩu. Phiên đăng nhập giữ 12 giờ.
3. Chọn mục ở cột trái, sửa, bấm **Lưu thay đổi**. Website hiện nội dung mới ngay ở lần tải trang kế tiếp.

| Mục | Sửa được gì |
| --- | --- |
| Thông tin trung tâm | Tên, điện thoại, email, địa chỉ, Zalo, Messenger, bản đồ, link tải App, bật tắt ghi chú “dữ liệu mẫu” |
| Banner trang chủ | Các slide: tiêu đề, mô tả, hai nút, ảnh hoặc video |
| Chương trình 12 lớp, Mốc năm học | Giới thiệu và nội dung hai học kỳ của từng lớp, ngày bắt đầu và kết thúc học kỳ |
| Lịch học các lớp | Mã lớp, ngày giờ học, hình thức, khai giảng, giáo viên |
| Đội ngũ giáo viên | Ảnh, tên, chức danh, giới thiệu, thành tích |
| Đợt test năng lực | Danh sách các đợt test |
| Tài liệu và đề luyện tập | Kho tệp PDF của Thư viện kiến thức, tải tệp lên hoặc dán link Google Drive |
| Bài viết thư viện, Tin tức | Bài viết: tiêu đề, ảnh bìa, tóm tắt, các đoạn nội dung, tệp đính kèm |
| Đăng ký | Xem phiếu đăng ký tư vấn và đăng ký test, đổi trạng thái, xuất CSV |

Cách lưu trữ:

- Các mục ít dòng (thông tin trung tâm, banner, chương trình 12 lớp, mốc năm học, đợt test) nằm trong `data/content.json`. Mục nào chưa sửa thì dùng nội dung mặc định trong `lib/content.ts`. Nút **Về mặc định** xóa phần đã sửa của một mục.
- Các mục nhiều dòng và cập nhật thường xuyên (tin tức, bài viết thư viện, tài liệu, giáo viên, lịch học) nằm trong bảng `records` của `data/infimath.sqlite`. Trang quản trị hiện 25 dòng mỗi trang, có ô tìm, và mỗi lần chỉ tải, lưu đúng một dòng nên không chậm đi khi dữ liệu nhiều lên. Lưu xong chỉ những trang có hiện dòng đó được dựng lại.
- Lần chạy đầu, các mục này được nạp từ nội dung mẫu trong `lib/content.ts` và `lib/documents.ts`. Nếu `data/content.json` của bản cũ đã có các mục này thì chúng được chuyển sang SQLite, bản gốc giữ lại ở `data/content.truoc-khi-chuyen.json`.
- Khi đổi tệp của một dòng hoặc xóa dòng, tệp đã tải lên mà không còn nơi nào dùng sẽ tự bị xóa khỏi `data/uploads/`.
- Tệp tải lên nằm trong `data/uploads/` và được phục vụ qua `/tep/<tên>`. Ảnh tự thu về tối đa 1920px và chuyển sang WebP. Mỗi ảnh có thêm bản 480px và 960px trong `data/uploads/nho/` (thêm `?w=480` hoặc `?w=960` vào đường dẫn), trang web tự chọn bản vừa với khung hiển thị qua `srcset` (xem `lib/images.ts`). Thư mục `nho/` xóa đi cũng không sao, bản nhỏ sẽ được tạo lại khi có người xem. Nhận ảnh JPG, PNG, WebP, tệp PDF và video MP4, WebM, tối đa 40 MB. Không nhận GIF. Ô ảnh chỉ lấy ảnh tải lên, không dán được link ảnh bên ngoài, nên mọi ảnh trên website đều là WebP đã nén.
- Sao lưu website nghĩa là sao lưu thư mục `data/`.
- Bấm **Lưu** là ghi thẳng xuống ổ đĩa, tải lại trang hay khởi động lại máy chủ dữ liệu vẫn còn. Chạy `npm run build` và `npm run start` với cùng một thư mục `data/` (cùng giá trị `INFIMATH_DATA_DIR`), vì các trang được dựng sẵn lúc build từ dữ liệu trong thư mục đó.
- Trang quản trị cần máy chủ Node có ổ đĩa ghi được và giữ lại dữ liệu (VPS, máy chủ riêng). Trên Vercel website vẫn chạy để xem giao diện với nội dung mẫu, nhưng dữ liệu nằm trong thư mục tạm: nội dung đã sửa và tệp tải lên mất khi máy chủ khởi động lại, trang quản trị hiện cảnh báo, và phiếu đăng ký bị từ chối kèm lời nhắn gọi điện (xem `lib/data-dir.ts`).
- Bản xem thử tĩnh (`STATIC_PREVIEW=1`) không có trang quản trị.

Thêm một trường hoặc một mục mới: khai báo trong `lib/admin/schema.ts`, form và bước kiểm tra dữ liệu tự sinh theo đó.

## SEO

- Đặt tên miền chính thức vào biến `SITE_URL` trong `.env.local` (ví dụ `SITE_URL=https://infimath.vn`) **trước khi** chạy `npm run build`. Giá trị này dùng cho thẻ canonical, ảnh chia sẻ, `robots.txt` và `sitemap.xml`. Chưa đặt thì các thẻ này trỏ về `http://localhost:3000`.
- Mỗi trang có tiêu đề, mô tả, canonical và thẻ chia sẻ (Open Graph, Twitter) riêng, khai báo bằng `pageMeta` trong `lib/seo.ts`. Tin tức và bài viết lấy tóm tắt làm mô tả, ảnh bìa làm ảnh chia sẻ (bản JPG 1200×630 tự tạo). Trang không có ảnh riêng dùng `public/og.jpg`.
- `/sitemap.xml` liệt kê mọi trang, giáo viên, bài viết và tin tức, tự cập nhật khi thêm, sửa, xóa trong trang quản trị. `/robots.txt` chặn trang quản trị, API và trang tra cứu.
- Dữ liệu có cấu trúc (schema.org): thông tin trung tâm ở mọi trang, `NewsArticle`/`Article` ở bài viết, `Person` ở hồ sơ giáo viên, `BreadcrumbList` ở các trang con. Số điện thoại, email, địa chỉ chỉ được đưa vào khi đã tắt ghi chú “dữ liệu mẫu” trong mục Thông tin trung tâm.
- Sau khi đưa website lên tên miền thật: khai báo website và gửi `sitemap.xml` trong Google Search Console.

## Bảo mật

- **Header bảo vệ** (trong `next.config.ts`): chính sách nội dung CSP, chống nhúng website vào khung của trang khác, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS. Nếu sau này nhúng mã từ dịch vụ ngoài (Google Analytics, Facebook Pixel, chat…) thì phải thêm tên miền của dịch vụ đó vào CSP, không thì trình duyệt sẽ chặn.
- **Đăng nhập quản trị**: mật khẩu trong `ADMIN_PASSWORD`, nên dài từ 12 ký tự và không dùng lại ở nơi khác. Sai 5 lần thì địa chỉ đó chờ 10 phút; cả website quá 100 lần sai trong 10 phút thì tạm khóa đăng nhập 10 phút. Đổi mật khẩu sẽ đăng xuất mọi phiên đang mở.
- **Phiếu đăng ký**: mỗi địa chỉ gửi tối đa 5 phiếu và tra cứu 30 lần trong 10 phút, cả website tối đa 300 phiếu mỗi giờ. Trang tra cứu không trả về họ tên, số điện thoại hay lời nhắn.
- **Dữ liệu cá nhân**: họ tên và số điện thoại phụ huynh nằm trong `data/infimath.sqlite`, không mã hóa. Giới hạn người có quyền vào máy chủ, không đưa `data/` và `.env.local` lên kho mã nguồn, và giữ bản sao lưu `data/` ở nơi an toàn. Xóa phiếu khi phụ huynh yêu cầu hoặc khi không còn cần dùng bằng nút xóa trong mục Đăng ký. Tệp CSV xuất ra cũng chứa số điện thoại, đừng gửi qua kênh công khai.
- **HTTPS là bắt buộc khi chạy thật**: không có HTTPS thì mật khẩu quản trị và thông tin phụ huynh đi qua mạng ở dạng đọc được, và cookie đăng nhập (chỉ gửi qua HTTPS ở bản production) sẽ không hoạt động. Đặt nginx hoặc Caddy phía trước làm HTTPS; proxy phải gửi header `X-Forwarded-For` và `X-Forwarded-Host` để giới hạn tần suất và kiểm tra nguồn gửi hoạt động đúng.
- Trang `/chinh-sach-bao-mat/` mô tả cách website xử lý thông tin. Đọc lại và sửa cho đúng quy trình thật của trung tâm trước khi công khai.

## Thay thông tin trung tâm

| Vị trí | Nội dung |
| --- | --- |
| lib/content.ts | Nội dung mặc định (trang quản trị sửa đè lên): thông tin liên hệ, banner trang chủ (ảnh hoặc video), cấp học, nội dung 12 lớp, lịch học, giáo viên, thư viện kiến thức, tin tức, đợt test năng lực |
| lib/documents.ts | Kho tài liệu và đề luyện tập của Thư viện: lớp, loại, tên, đường dẫn tệp PDF hoặc link Google Drive |
| components/library/ | Kho tài liệu có tìm kiếm, lọc theo lớp và hộp thoại xem tài liệu |
| lib/store.ts | Đọc và ghi các mục ít dòng trong data/content.json |
| lib/records.ts | Đọc và ghi các mục nhiều dòng trong SQLite: tin tức, bài viết thư viện, tài liệu, giáo viên, lịch học |
| app/api/ | API công khai cho danh sách chia trang (danh-sach), kho tài liệu (tai-lieu), ô tìm kiếm (tim-kiem) và API của trang quản trị (quan-tri) |
| lib/admin/ | Trang quản trị: khai báo các mục (schema.ts), đăng nhập (auth.ts), tệp tải lên (uploads.ts) |
| components/admin/ | Giao diện trang quản trị |
| lib/menu.ts | Menu chính, menu con và dữ liệu cho ô tìm kiếm |
| components/layout/ | Khung trang: Header, Footer, Logo, nút liên hệ nổi, ô tìm kiếm, hộp thoại, nút đăng ký |
| components/home/ | Banner trang chủ (Hero) và hình minh họa (HeroArt) |
| components/sections/ | Các khối nội dung dùng lại giữa các trang: Intro, LevelGrid, Teachers, ArticleCards, ClassList, Banner… |
| components/forms/ | Phiếu đăng ký (Registration) và tra cứu (Lookup) |
| components/decor/ | Hình vector trang trí (Shapes, Wave) |
| hooks/useReveal.ts | Hiệu ứng hiện dần khi cuộn |
| app/globals.css | Màu, chữ và bố cục theo kích thước màn hình |
| public/images/ | Ảnh lớp học, ảnh giáo viên, học sinh và vật dụng |
| public/tai-lieu/ | Bốn phiếu luyện Toán mẫu. Tài liệu thật nên để trên Google Drive rồi dán link vào files của bài viết trong library |
| pages/api/dang-ky.ts | Kiểm tra biểu mẫu, lưu SQLite và tra cứu |
| scripts/dang-ky.mjs | Xem và cập nhật đăng ký bằng dòng lệnh trên máy chủ |

Trước khi công khai, điền phone, email, address trong site và thay dữ liệu minh họa bằng thông tin có thật được phép đăng. Hình người, hồ sơ giáo viên, thành tích, ngày khai giảng, lịch học và thông báo tuyển sinh là ví dụ. Sau đó đặt site.demo thành false để bỏ chú thích mẫu. Thuộc tính này chỉ điều khiển chú thích. Lịch từng lớp sửa trong mục Lịch học các lớp của trang quản trị. Mỗi mã lớp phải duy nhất.

## Cấu trúc trang

| Menu | Đường dẫn |
| --- | --- |
| Trang chủ (bấm logo) | / |
| Giới thiệu | /gioi-thieu/ |
| Chương trình học › cấp học › lớp | /chuong-trinh-hoc/, /chuong-trinh-hoc/tieu-hoc/, /chuong-trinh-hoc/tieu-hoc/lop-1/ |
| Đội ngũ giáo viên | /giao-vien/, /giao-vien/ten-giao-vien/ |
| Thư viện kiến thức › cấp học › bài viết | /thu-vien/, /thu-vien/thcs/, /thu-vien/thcs/ten-bai/ |
| App học tập Infimath | /app-hoc-tap/ |
| Tin tức › chuyên mục › bài viết | /tin-tuc/, /tin-tuc/tin-infimath/, /tin-tuc/tin-infimath/ten-bai/ |
| Đăng ký test năng lực | /dang-ky-test/ |
| Liên hệ | /lien-he/ |

Trang /tra-cuu/ không nằm trong menu, dùng để tra mã sau khi gửi phiếu tư vấn hoặc phiếu đăng ký test.

## Quản lý đăng ký tư vấn

Bản Node.js trong ZIP tiếp nhận và lưu yêu cầu thật trên máy đang chạy ứng dụng. Mã đăng ký được tạo tự động. Trang tra cứu chỉ hiển thị trạng thái, khối lớp, hình thức và mã lớp. Không có chức năng tự gửi SMS hoặc email.

SQLite nằm tại `data/infimath.sqlite`, được tạo ở lần sử dụng đầu tiên. Có thể đặt biến INFIMATH_DATA_DIR trong .env.local để dùng thư mục dữ liệu riêng. Không đặt thư mục đó trong public. Dùng máy chủ Node có ổ đĩa ghi được, lưu bền vững. Nếu dùng máy chủ không lưu tệp bền vững hoặc triển khai nhiều máy, hãy thay lớp lưu trữ bằng cơ sở dữ liệu dùng chung.

Trên máy chủ, người quản lý có thể liệt kê đăng ký, xem một mã, hoặc cập nhật trạng thái. Thay INF-XXXX bằng mã thực tế.

```sh
npm run registrations
npm run registrations -- INF-XXXX
npm run registrations -- INF-XXXX "Đã liên hệ"
npm run registrations -- INF-XXXX "Đã xếp lớp"
```

Các lệnh này có thể hiển thị số điện thoại phụ huynh. Giới hạn quyền truy cập máy chủ và thiết lập sao lưu, thời hạn lưu dữ liệu, HTTPS và giới hạn tần suất gửi trước khi vận hành công khai. Không đưa thư mục data hoặc .env.local vào kho mã nguồn.

## Bản xem thử tĩnh

Để tạo bản chỉ xem giao diện trên máy chủ tĩnh, đặt STATIC_PREVIEW=1 trước khi chạy `npm run build`. Phục vụ thư mục out bằng máy chủ HTTP. Ở chế độ này biểu mẫu chỉ lưu mã cùng thông tin lớp trong localStorage của trình duyệt, không thu thập thông tin liên hệ và không có API. Bỏ biến này rồi build lại để trở về bản đầy đủ.

## Tài nguyên

Cấu trúc tham khảo từ [MathExpress](https://mathexpress.vn/). Nội dung, minh họa và phiếu bài tập được soạn cho bản INFIMATH. Hình ảnh minh họa được tạo bằng AI. Các gói phông chữ và biểu tượng có giấy phép riêng trong thư mục gói tương ứng sau khi cài đặt.
