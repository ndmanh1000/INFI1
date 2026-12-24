// Thư mục dữ liệu của website: SQLite, content.json và tệp tải lên.
import os from "node:os";
import path from "node:path";

// Vercel và các nền tảng serverless tương tự không cho ghi ra ổ đĩa của ứng dụng, chỉ có thư mục tạm
// bị xóa mỗi lần máy chủ khởi động lại. Ở đó website vẫn chạy được với nội dung mẫu, nhưng mọi thứ
// sửa trong trang quản trị sẽ không được giữ lại, và phiếu đăng ký bị từ chối thay vì âm thầm mất.
export const ephemeral = () =>
  !process.env.INFIMATH_DATA_DIR && Boolean(process.env.VERCEL);

export const dataDir = () =>
  process.env.INFIMATH_DATA_DIR
    ? path.resolve(process.env.INFIMATH_DATA_DIR)
    : ephemeral()
      ? path.join(os.tmpdir(), "infimath-data")
      : path.resolve("./data");
