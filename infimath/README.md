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

## Thay thông tin trung tâm

| Vị trí | Nội dung |
| --- | --- |
| lib/content.ts | Thông tin liên hệ, khối, khóa học, giáo viên, bảng vàng, lịch, bài viết và danh mục PDF |
| components/Hero.tsx | Ba nội dung đầu trang, lời giới thiệu và hình trang trí |
| components/Frame.tsx | Logo, menu, tìm kiếm, hộp tư vấn và chân trang |
| app/globals.css | Màu, chữ và bố cục theo kích thước màn hình |
| public/images/ | Ảnh lớp học, ảnh giáo viên, học sinh và vật dụng |
| public/tai-lieu/ | Bốn phiếu luyện Toán, mỗi phiếu gồm bài tập và hướng dẫn giải |
| pages/api/dang-ky.ts | Kiểm tra biểu mẫu, lưu SQLite và tra cứu |
| scripts/dang-ky.mjs | Xem và cập nhật đăng ký bằng dòng lệnh trên máy chủ |

Trước khi công khai, điền phone, email, address trong site và thay dữ liệu minh họa bằng thông tin có thật được phép đăng. Hình người, hồ sơ giáo viên, thành tích, ngày khai giảng, lịch học và thông báo tuyển sinh là ví dụ. Sau đó đặt site.demo thành false để bỏ chú thích mẫu. Thuộc tính này chỉ điều khiển chú thích. Để sửa lịch từng lớp, thay mảng schedules bằng dữ liệu thực, giữ các trường code, slug, grade, mode, days, start và time. Mỗi mã lớp phải duy nhất.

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
