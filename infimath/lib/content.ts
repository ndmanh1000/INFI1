import { documents } from "./documents";

// Nội dung mặc định của website. Trang quản trị (/quan-tri/) sửa đè lên, xem lib/store.ts và lib/records.ts.
// Nội dung mẫu. Cập nhật lớp, nhân sự và dữ liệu liên hệ trước khi mở tuyển sinh.
export const site = {
  name: "INFIMATH",
  slogan: "Tư duy không giới hạn",
  // TODO: các thông tin liên hệ dưới đây là dữ liệu mẫu, thay bằng thông tin thật.
  email: "lienhe@infimath.example",
  phone: "0900 000 000",
  address: "Số 1 đường Mẫu, phường Mẫu, Hà Nội",
  hours: "Thứ 2 – Chủ nhật, 8:00 – 21:00",
  // Link nhúng Google Maps (Chia sẻ → Nhúng bản đồ → sao chép phần src). Để trống thì ẩn bản đồ.
  map: "",
  // zalo: số điện thoại Zalo. messenger: tên trang Facebook (phần sau facebook.com/) hoặc link m.me đầy đủ.
  // Để trống thì nút chat tương ứng trong Contact Widget sẽ ẩn.
  zalo: "0900000000", // TODO: số mẫu, thay bằng số Zalo thật
  messenger: "infimath", // TODO: tên mẫu, thay bằng fanpage thật
  schoolYear: "2026 – 2027",
  // Link tải App học tập. Để trống thì nút hiển thị "Sắp ra mắt".
  appStore: "",
  googlePlay: "",
  demo: true,
};

// Banner trang chủ. media.type nhận "image" hoặc "video".
// Ảnh: đặt tệp vào public/images rồi ghi đường dẫn vào src.
// Video: đặt tệp .mp4 vào public/videos, ghi đường dẫn vào src và ảnh chờ vào poster.
// cutout: true dùng cho ảnh nền trong suốt (đặt nổi trên hình tròn thay vì trong khung ảnh).
export type Media = {
  type: "image" | "video";
  src: string;
  poster?: string;
  cutout?: boolean;
};
export const banners: {
  first: string;
  second: string;
  intro: string;
  label: string;
  url: string;
  label2: string;
  url2: string;
  media: Media;
}[] = [
  {
    first: "Tư duy Toán học",
    second: "không giới hạn",
    intro:
      "Đồng hành cùng học sinh từ lớp 1 đến lớp 12 xây nền tảng vững chắc, rèn tư duy và tự tin chinh phục các kỳ thi.",
    label: "Xem chương trình học",
    url: "/chuong-trinh-hoc/",
    label2: "Đăng ký test năng lực",
    url2: "/dang-ky-test/",
    media: { type: "image", src: "/images/students.webp", cutout: true },
  },
  {
    first: "Học đúng lớp",
    second: "tiến bộ từng tuần",
    intro:
      "Bài test năng lực đầu vào giúp thầy cô hiểu con đang ở đâu, từ đó xếp lớp và gợi ý lộ trình phù hợp cho cả năm học.",
    label: "Đăng ký test năng lực",
    url: "/dang-ky-test/",
    label2: "Đội ngũ giáo viên",
    url2: "/giao-vien/",
    media: { type: "image", src: "/images/campus/3.webp" },
  },
  {
    first: "Luyện Toán mỗi ngày",
    second: "cùng App Infimath",
    intro:
      "Làm bài tập theo từng buổi học, xem lại lời giải và theo dõi tiến bộ của con ngay trên điện thoại.",
    label: "Tìm hiểu App học tập",
    url: "/app-hoc-tap/",
    label2: "Thư viện kiến thức",
    url2: "/thu-vien/",
    media: { type: "image", src: "/images/campus/2.webp" },
  },
];

export const levels = [
  {
    slug: "tieu-hoc",
    title: "Tiểu học",
    range: "Lớp 1 – 5",
    grades: [1, 2, 3, 4, 5],
    icon: 0,
    bg: "#DFF6F4",
    tone: "#00857E",
    outline:
      "Bắt đầu bằng trò chơi, hình vẽ và những tình huống gần gũi để con hiểu ý nghĩa của phép tính và tự tin trình bày bài giải.",
  },
  {
    slug: "thcs",
    title: "Trung học cơ sở",
    range: "Lớp 6 – 9",
    grades: [6, 7, 8, 9],
    icon: 2,
    bg: "#FFF1D2",
    tone: "#8F5E00",
    outline:
      "Chuyển từ tính toán sang lập luận, kết nối đại số với hình học qua các bài toán vừa sức và thử thách nâng cao.",
  },
  {
    slug: "thpt",
    title: "Trung học phổ thông",
    range: "Lớp 10 – 12",
    grades: [10, 11, 12],
    icon: 3,
    bg: "#FFE4DB",
    tone: "#C2401C",
    outline:
      "Củng cố các mạch kiến thức THPT, tập mô hình hóa bài toán thực tế và chuẩn bị cho kỳ thi tốt nghiệp.",
  },
];
export const levelOf = (grade: number) =>
  levels.find((l) => l.grades.includes(grade))!;
export const gradeUrl = (grade: number) =>
  "/chuong-trinh-hoc/" + levelOf(grade).slug + "/lop-" + grade + "/";

// Mỗi lớp: lời mô tả và nội dung học theo hai học kỳ.
export const grades = [
  {
    grade: 1,
    intro:
      "Năm đầu tiên làm quen với con số. Con đếm, so sánh và cộng trừ bằng que tính, hình vẽ và các trò chơi, rồi tập nói lại cách mình tìm ra kết quả.",
    hk1: [
      "Các số đến 10, so sánh và sắp thứ tự",
      "Phép cộng, phép trừ trong phạm vi 10",
      "Nhận biết hình vuông, hình tròn, hình tam giác, hình chữ nhật",
    ],
    hk2: [
      "Các số đến 100",
      "Cộng, trừ không nhớ trong phạm vi 100",
      "Đo độ dài bằng xăng-ti-mét, xem giờ đúng và các ngày trong tuần",
    ],
  },
  {
    grade: 2,
    intro:
      "Con luyện cộng trừ có nhớ, bắt đầu học bảng nhân chia và tập đọc kỹ đề bài toán có lời văn trước khi đặt phép tính.",
    hk1: [
      "Cộng, trừ có nhớ trong phạm vi 100",
      "Bài toán về nhiều hơn, ít hơn",
      "Ki-lô-gam, lít, đường thẳng và đường gấp khúc",
    ],
    hk2: [
      "Bảng nhân, bảng chia 2 và 5",
      "Các số đến 1000, cộng trừ trong phạm vi 1000",
      "Khối trụ, khối cầu, xem đồng hồ và tiền Việt Nam",
    ],
  },
  {
    grade: 3,
    intro:
      "Con hoàn thiện bảng nhân chia, làm quen với số lớn và bắt đầu tính chu vi, diện tích. Các bài toán hai bước giúp con tập lập kế hoạch giải.",
    hk1: [
      "Bảng nhân, bảng chia từ 3 đến 9",
      "Nhân, chia số có hai, ba chữ số với số có một chữ số",
      "Góc vuông, trung điểm, hình tròn; mi-li-mét, gam, mi-li-lít",
    ],
    hk2: [
      "Các số đến 100 000",
      "Chu vi, diện tích hình chữ nhật và hình vuông",
      "Làm quen với bảng số liệu và khả năng xảy ra của một sự kiện",
    ],
  },
  {
    grade: 4,
    intro:
      "Lớp 4 mở ra phân số và các dạng toán điển hình. Con học vẽ sơ đồ đoạn thẳng để nhìn thấy quan hệ giữa các đại lượng.",
    hk1: [
      "Số tự nhiên đến lớp triệu và bốn phép tính",
      "Trung bình cộng, tìm hai số khi biết tổng và hiệu",
      "Góc, hai đường thẳng vuông góc và song song",
    ],
    hk2: [
      "Phân số và các phép tính với phân số",
      "Hình bình hành, hình thoi",
      "Tìm phân số của một số, đọc biểu đồ cột",
    ],
  },
  {
    grade: 5,
    intro:
      "Năm cuối cấp Tiểu học. Con học số thập phân, tỉ số phần trăm, toán chuyển động và hệ thống lại kiến thức để sẵn sàng bước vào lớp 6.",
    hk1: [
      "Số thập phân và bốn phép tính",
      "Tỉ số và tỉ số phần trăm",
      "Diện tích hình tam giác, hình thang",
    ],
    hk2: [
      "Chu vi, diện tích hình tròn; thể tích hình hộp chữ nhật, hình lập phương",
      "Toán chuyển động đều",
      "Ôn tập cuối cấp và làm quen đề kiểm tra đầu vào lớp 6",
    ],
  },
  {
    grade: 6,
    intro:
      "Bước chuyển từ Tiểu học lên THCS. Con làm quen với số nguyên, cách viết lời giải chặt chẽ và những khái niệm hình học đầu tiên.",
    hk1: [
      "Số tự nhiên, lũy thừa, tính chia hết, ƯCLN và BCNN",
      "Số nguyên và các phép tính",
      "Hình phẳng trong thực tiễn, tính đối xứng",
    ],
    hk2: [
      "Phân số và số thập phân",
      "Điểm, đường thẳng, đoạn thẳng, góc",
      "Thu thập dữ liệu và xác suất thực nghiệm",
    ],
  },
  {
    grade: 7,
    intro:
      "Con học số hữu tỉ, số thực và bắt đầu chứng minh hình học. Mỗi bài chứng minh được tách thành các bước nhỏ, có lí do đi kèm.",
    hk1: [
      "Số hữu tỉ, số thực, căn bậc hai số học",
      "Góc và đường thẳng song song",
      "Tam giác bằng nhau",
    ],
    hk2: [
      "Tỉ lệ thức, đại lượng tỉ lệ thuận và tỉ lệ nghịch",
      "Biểu thức đại số, đa thức một biến",
      "Quan hệ giữa các yếu tố trong tam giác, các đường đồng quy",
    ],
  },
  {
    grade: 8,
    intro:
      "Trọng tâm là biến đổi đại số và hình học tứ giác, tam giác đồng dạng. Đây là nền cho chương trình lớp 9 và kỳ thi vào lớp 10.",
    hk1: [
      "Đa thức nhiều biến, hằng đẳng thức, phân tích đa thức thành nhân tử",
      "Tứ giác và các hình tứ giác đặc biệt",
      "Định lí Thalès",
    ],
    hk2: [
      "Phân thức đại số",
      "Phương trình bậc nhất, hàm số bậc nhất và đồ thị",
      "Tam giác đồng dạng, định lí Pythagore, xác suất",
    ],
  },
  {
    grade: 9,
    intro:
      "Năm học hướng tới kỳ thi vào lớp 10. Con học theo chuyên đề, luyện đề có giới hạn thời gian và ghi lại nhóm lỗi thường gặp để sửa dần.",
    hk1: [
      "Hệ phương trình bậc nhất hai ẩn, bất phương trình",
      "Căn bậc hai, căn bậc ba",
      "Hệ thức lượng trong tam giác vuông, đường tròn",
    ],
    hk2: [
      "Hàm số y = ax², phương trình bậc hai và định lí Viète",
      "Góc nội tiếp, tứ giác nội tiếp; hình trụ, hình nón, hình cầu",
      "Luyện đề thi vào lớp 10 và chữa lỗi sai",
    ],
  },
  {
    grade: 10,
    intro:
      "Con làm quen với cách học ở THPT: nhiều khái niệm mới, yêu cầu lập luận cao hơn. Lớp học chú trọng hiểu bản chất trước khi luyện dạng.",
    hk1: [
      "Mệnh đề, tập hợp, bất phương trình bậc nhất hai ẩn",
      "Hệ thức lượng trong tam giác",
      "Vectơ và các phép toán vectơ",
    ],
    hk2: [
      "Hàm số bậc hai, dấu của tam thức bậc hai",
      "Tọa độ trong mặt phẳng: đường thẳng, đường tròn, ba đường conic",
      "Đại số tổ hợp và xác suất",
    ],
  },
  {
    grade: 11,
    intro:
      "Lớp 11 có lượng kiến thức lớn nhất của bậc THPT: lượng giác, giới hạn, đạo hàm và hình học không gian. Con học cách liên hệ công thức với đồ thị và hình vẽ.",
    hk1: [
      "Hàm số lượng giác và phương trình lượng giác",
      "Dãy số, cấp số cộng, cấp số nhân; giới hạn và hàm số liên tục",
      "Quan hệ song song trong không gian",
    ],
    hk2: [
      "Hàm số mũ, hàm số logarit",
      "Đạo hàm",
      "Quan hệ vuông góc trong không gian, các quy tắc tính xác suất",
    ],
  },
  {
    grade: 12,
    intro:
      "Năm học của kỳ thi tốt nghiệp THPT. Con hoàn thành chương trình, ôn theo chuyên đề và luyện đề theo cấu trúc bài thi.",
    hk1: [
      "Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
      "Vectơ và hệ tọa độ trong không gian",
      "Các số đặc trưng đo mức độ phân tán",
    ],
    hk2: [
      "Nguyên hàm, tích phân và ứng dụng",
      "Phương trình mặt phẳng, đường thẳng, mặt cầu; xác suất có điều kiện",
      "Tổng ôn và luyện đề thi tốt nghiệp THPT",
    ],
  },
];

// Mốc thời gian của năm học, hiển thị ở trang từng lớp.
export const terms = [
  { name: "Học kỳ I", from: "07/09/2026", to: "16/01/2027" },
  { name: "Học kỳ II", from: "25/01/2027", to: "29/05/2027" },
  { name: "Khóa hè", from: "14/06/2027", to: "07/08/2027" },
];

export const teachers = [
  {
    slug: "nguyen-minh-anh",
    name: "Cô Nguyễn Minh Anh",
    title: "Trưởng bộ môn Toán Tiểu học",
    subject: "Toán Tiểu học",
    bio: "Cô dùng que tính, tranh và sơ đồ để học sinh nhìn thấy mối quan hệ giữa các đại lượng. Mỗi bài học kết thúc bằng việc các em kể lại cách giải theo lời của mình.",
    achievements: [
      "Cử nhân Sư phạm Tiểu học",
      "10 năm giảng dạy Toán Tiểu học",
      "Nhiều học sinh đạt giải tại các sân chơi Toán tư duy",
    ],
  },
  {
    slug: "tran-hoang-nam",
    name: "Thầy Trần Hoàng Nam",
    title: "Giáo viên Toán THCS",
    subject: "Toán lớp 6 – 8",
    bio: "Thầy bắt đầu từ các dự đoán và phản ví dụ. Học sinh thử nhiều cách tiếp cận trước khi lựa chọn lập luận gọn và chặt chẽ.",
    achievements: [
      "Cử nhân Sư phạm Toán",
      "8 năm giảng dạy Toán THCS",
      "Biên soạn bộ phiếu luyện tập Số học và Hình học lớp 6 – 8",
    ],
  },
  {
    slug: "le-thu-ha",
    name: "Cô Lê Thu Hà",
    title: "Phụ trách lớp 9 và ôn thi vào 10",
    subject: "Toán lớp 9",
    bio: "Cô hướng dẫn học sinh phân tích đề, nhận diện dữ kiện quan trọng và ghi lại từng lỗi sai. Khi chữa bài, cả lớp cùng so sánh các phương án trình bày.",
    achievements: [
      "Thạc sĩ Lý luận và phương pháp dạy học môn Toán",
      "12 năm luyện thi vào lớp 10",
      "Nhiều học sinh đạt điểm 9 trở lên môn Toán trong kỳ thi vào lớp 10",
    ],
  },
  {
    slug: "pham-quoc-bao",
    name: "Thầy Phạm Quốc Bảo",
    title: "Trưởng bộ môn Toán THPT",
    subject: "Toán THPT và ôn thi tốt nghiệp",
    bio: "Thầy kết nối công thức, đồ thị và dữ liệu thực tế. Những bài tập nhỏ giúp học sinh tự đánh giá phần kiến thức cần luyện thêm.",
    achievements: [
      "Thạc sĩ Toán ứng dụng",
      "11 năm giảng dạy Toán THPT",
      "Nhiều học sinh đạt điểm 9 trở lên môn Toán trong kỳ thi tốt nghiệp THPT",
    ],
  },
].map((t, i) => ({ ...t, photo: "/images/teachers/" + (i + 1) + ".webp" }));

export const formats = ["Tại trung tâm", "Trực tuyến"] as const;
const slots = ["Thứ 2 và thứ 5", "Thứ 3 và thứ 6", "Thứ 4 và thứ 7"];
// Lịch học trong năm của từng lớp. Mỗi mã lớp (code) phải duy nhất.
export const schedules = grades.flatMap(({ grade }) => {
  const level = levelOf(grade);
  const i = levels.indexOf(level);
  // Lịch học ghi giáo viên bằng slug của thầy cô.
  const teacher =
    teachers[grade <= 5 ? 0 : grade <= 8 ? 1 : grade === 9 ? 2 : 3].slug;
  const time = grade <= 5 ? "17:30 – 19:00" : "19:15 – 20:45";
  const rows = formats.map((mode, m) => ({
    code: ["TH", "CS", "PT"][i] + "-" + grade + (m ? "B" : "A"),
    grade,
    name: "Toán lớp " + grade,
    mode: mode as string,
    days: slots[(grade + m) % 3],
    time,
    start: terms[0].from,
    teacher,
  }));
  const exam = {
    5: ["LT6", "Luyện thi vào lớp 6"],
    9: ["LT10", "Luyện thi vào lớp 10"],
    12: ["TN", "Ôn thi tốt nghiệp THPT"],
  }[grade];
  if (exam)
    rows.push({
      code: exam[0] + "-" + grade + "A",
      grade,
      name: exam[1],
      mode: formats[0],
      days: "Chủ nhật",
      time: "08:30 – 10:30",
      start: terms[1].from,
      teacher,
    });
  return rows;
});

// Các đợt test năng lực đầu vào.
export const testSessions = [
  "Thứ 7, 09/01/2027 · 09:00 – 10:30",
  "Chủ nhật, 10/01/2027 · 14:30 – 16:00",
  "Thứ 7, 16/01/2027 · 09:00 – 10:30",
  "Chủ nhật, 17/01/2027 · 14:30 – 16:00",
];

// Thư viện kiến thức. files là tài liệu đính kèm:
// dán link chia sẻ Google Drive vào url, phụ huynh bấm sẽ được chuyển sang Drive để tải về.
// Bốn tệp mẫu dưới đây đang trỏ tới PDF trong public/tai-lieu.
export const library = [
  {
    slug: "so-do-doan-thang",
    level: "tieu-hoc",
    grade: 4,
    title: "Vẽ sơ đồ đoạn thẳng để gỡ rối bài toán tổng và hiệu",
    date: "22/11/2026",
    photo: 1,
    summary: "Thử một bài toán nhỏ với hai đoạn thẳng và một phép chia.",
    body: [
      [
        "Bắt đầu từ câu chuyện",
        "Lan và An có 36 viên bi. Lan nhiều hơn An 8 viên. Mỗi bạn có bao nhiêu viên? Hãy vẽ hai đoạn thẳng có cùng điểm đầu, đoạn của Lan dài hơn của An một đoạn ứng với 8 viên.",
      ],
      [
        "Đưa về hai phần bằng nhau",
        "Bỏ phần chênh lệch của Lan, ta còn 36 − 8 = 28 viên. Chia đều được 14 viên cho mỗi phần. An có 14 viên, Lan có 14 + 8 = 22 viên.",
      ],
      [
        "Đối chiếu với đề bài",
        "Hai bạn có tổng cộng 22 + 14 = 36 viên và chênh nhau 22 − 14 = 8 viên. Cả hai điều kiện đều đúng. Em thử đổi tổng thành 40 và hiệu thành 6 rồi giải lại nhé.",
      ],
    ],
    files: [
      {
        name: "Phiếu luyện tập: Tìm hai số khi biết tổng và hiệu (có lời giải)",
        url: "/tai-lieu/1.pdf",
      },
    ],
  },
  {
    slug: "tinh-nham-moi-ngay",
    level: "tieu-hoc",
    grade: 2,
    title: "Mười phút tính nhẩm mỗi ngày cho học sinh lớp 1 – 3",
    date: "05/12/2026",
    photo: 4,
    summary:
      "Ba trò chơi ngắn giúp con cộng trừ nhanh hơn mà không cần giấy bút.",
    body: [
      [
        "Tách số để tròn chục",
        "Với 8 + 7, con tách 7 thành 2 và 5. Lấy 8 + 2 được 10, thêm 5 nữa là 15. Khi quen với việc tìm “bạn của 10”, con sẽ không cần đếm ngón tay.",
      ],
      [
        "Đếm nhảy khi đi cầu thang",
        "Mỗi bậc thang đọc một số cách nhau 2, 5 hoặc 10 đơn vị. Trò chơi này chuẩn bị cho bảng nhân và giúp con cảm nhận được quy luật của dãy số.",
      ],
      [
        "Hỏi ngược lại",
        "Thay vì hỏi 9 + 6 bằng mấy, phụ huynh thử hỏi “15 gồm 9 và mấy?”. Câu hỏi ngược giúp con thấy phép cộng và phép trừ đi cùng nhau.",
      ],
    ],
    files: [],
  },
  {
    slug: "cong-tru-phan-so",
    level: "thcs",
    grade: 6,
    title: "Cộng trừ phân số: ba lỗi học sinh lớp 6 hay gặp",
    date: "28/11/2026",
    photo: 5,
    summary: "Quy đồng chưa đúng, quên rút gọn và nhầm dấu khi trừ số âm.",
    body: [
      [
        "Cộng thẳng tử với tử, mẫu với mẫu",
        "1/2 + 1/3 không bằng 2/5. Hãy hình dung nửa cái bánh và một phần ba cái bánh: phải cắt cả hai thành các miếng bằng nhau, tức là quy đồng về mẫu 6, rồi mới cộng được 3/6 + 2/6 = 5/6.",
      ],
      [
        "Quên rút gọn kết quả",
        "Sau khi tính, con kiểm tra xem tử và mẫu có ước chung nào lớn hơn 1 không. Thói quen này giúp các bước tính tiếp theo gọn hơn nhiều.",
      ],
      [
        "Nhầm dấu khi trừ phân số âm",
        "Trừ đi một số âm là cộng với số đối của nó. Con nên viết rõ bước đổi dấu thay vì nhẩm trong đầu, nhất là khi biểu thức có nhiều hơn hai phân số.",
      ],
    ],
    files: [
      {
        name: "Phiếu luyện tập: Phân số và phép tính (có lời giải)",
        url: "/tai-lieu/2.pdf",
      },
    ],
  },
  {
    slug: "on-thi-vao-10",
    level: "thcs",
    grade: 9,
    title: "Ôn thi vào lớp 10 thế nào để tránh lặp lại lỗi sai?",
    date: "10/12/2026",
    photo: 3,
    summary: "Một cuốn sổ nhỏ giúp con nhận ra điểm yếu sau mỗi lần luyện đề.",
    body: [
      [
        "Ghi nguyên nhân, đừng chỉ chép đáp án",
        "Khi gặp bài sai, hãy đánh dấu bước đầu tiên mình đi chệch hướng. Chẳng hạn, với một phương trình chứa căn, có thể em đã quên điều kiện xác định hoặc bỏ qua bước thử lại nghiệm.",
      ],
      [
        "Làm lại sau hai ngày",
        "Che phần đáp án và đặt đồng hồ để tự giải lại. Nếu vẫn nhầm bước cũ, hãy thử một bài tương tự với dữ kiện khác và giải thích vì sao từng phép biến đổi hợp lệ.",
      ],
      [
        "Dành thời gian cho bước rà soát",
        "Trong lần luyện đề tiếp theo, hãy dành năm phút cuối để rà lại ba lỗi thường gặp nhất trong sổ. Kiểm tra cả điều kiện, đơn vị và kết luận.",
      ],
    ],
    files: [
      {
        name: "Phiếu luyện tập: Phương trình bậc hai (có lời giải)",
        url: "/tai-lieu/3.pdf",
      },
    ],
  },
  {
    slug: "khao-sat-ham-so",
    level: "thpt",
    grade: 12,
    title: "Bốn bước khảo sát và vẽ đồ thị hàm số",
    date: "15/12/2026",
    photo: 2,
    summary:
      "Từ tập xác định đến bảng biến thiên, mỗi bước trả lời một câu hỏi về đồ thị.",
    body: [
      [
        "Tập xác định và giới hạn",
        "Trước tiên, xác định hàm số có nghĩa ở đâu và đồ thị đi về đâu khi x tiến ra vô cực hoặc tiến tới điểm gián đoạn. Bước này cho biết các đường tiệm cận nếu có.",
      ],
      [
        "Đạo hàm và bảng biến thiên",
        "Tính đạo hàm, tìm nghiệm và xét dấu. Bảng biến thiên tóm tắt nơi hàm số tăng, giảm và các điểm cực trị. Phần lớn câu hỏi trắc nghiệm có thể trả lời ngay từ bảng này.",
      ],
      [
        "Điểm đặc biệt và vẽ đồ thị",
        "Tìm giao điểm với hai trục tọa độ, thêm một vài điểm phụ rồi nối theo chiều biến thiên. Cuối cùng, đối chiếu hình vẽ với bảng biến thiên để chắc rằng không có chỗ nào mâu thuẫn.",
      ],
    ],
    files: [
      {
        name: "Phiếu luyện tập: Khảo sát hàm số (có lời giải)",
        url: "/tai-lieu/4.pdf",
      },
    ],
  },
  {
    slug: "hoc-vecto-lop-10",
    level: "thpt",
    grade: 10,
    title: "Vectơ lớp 10: hiểu bằng hình trước khi dùng công thức",
    date: "01/12/2026",
    photo: 6,
    summary: "Quy tắc ba điểm và quy tắc hình bình hành nhìn từ một chuyến đi.",
    body: [
      [
        "Vectơ là một chuyến đi",
        "Hãy coi vectơ AB là quãng đường đi từ A đến B, có hướng và có độ dài. Hai chuyến đi cùng hướng, cùng độ dài là hai vectơ bằng nhau, dù xuất phát ở đâu.",
      ],
      [
        "Quy tắc ba điểm",
        "Đi từ A đến B rồi từ B đến C cũng là đi từ A đến C. Vì vậy vectơ AB cộng vectơ BC bằng vectơ AC. Khi gặp tổng nhiều vectơ, con thử sắp xếp để điểm cuối của vectơ này là điểm đầu của vectơ kia.",
      ],
      [
        "Kiểm tra bằng tọa độ",
        "Sau khi học tọa độ, con có thể kiểm tra lại mọi đẳng thức vectơ bằng phép tính. Làm cả hai cách giúp con tin vào hình vẽ của mình hơn.",
      ],
    ],
    files: [],
  },
].map((p) => ({ ...p, photo: "/images/campus/" + p.photo + ".webp" }));

export const newsCategories = [
  { slug: "tin-infimath", title: "Tin tức Infimath" },
  { slug: "tin-giao-duc", title: "Tin giáo dục" },
  { slug: "tin-tuyen-dung", title: "Tin tuyển dụng" },
];
export const posts = [
  {
    slug: "lich-khai-giang",
    category: "tin-infimath",
    title: "Lịch khai giảng các lớp Toán học kỳ II",
    date: "18/12/2026",
    photo: 6,
    summary:
      "Các lớp từ lớp 1 đến lớp 12 có hai hình thức học, tại trung tâm và trực tuyến.",
    body: [
      [
        "Chọn lớp cho học kỳ mới",
        "Học kỳ II bắt đầu từ cuối tháng 1 với các lớp Toán theo từng khối và nhóm ôn thi vào lớp 6, vào lớp 10, tốt nghiệp THPT. Mỗi lớp có hai buổi học trong tuần. Học sinh có thể chọn khung giờ phù hợp với lịch chính khóa.",
      ],
      [
        "Cách đăng ký",
        "Mở Chương trình học, chọn lớp của con để xem lịch học trong năm. Học sinh mới đăng ký test năng lực để thầy cô xếp lớp phù hợp. Nếu phân vân, phụ huynh hãy để lại lời nhắn ở trang Liên hệ.",
      ],
    ],
  },
  {
    slug: "ra-mat-app-hoc-tap",
    category: "tin-infimath",
    title: "INFIMATH giới thiệu App học tập cho học sinh",
    date: "12/12/2026",
    photo: 2,
    summary:
      "Bài tập sau mỗi buổi học, lời giải và báo cáo tiến bộ được gom về một ứng dụng.",
    body: [
      [
        "Luyện tập sau mỗi buổi học",
        "Sau mỗi buổi, thầy cô giao bài trên App. Học sinh làm bài, nộp bài và xem lời giải chi tiết ngay trên điện thoại hoặc máy tính bảng.",
      ],
      [
        "Phụ huynh theo dõi được gì?",
        "Phụ huynh xem được số bài con đã làm, những chuyên đề con còn yếu và nhận xét của giáo viên sau từng tuần học.",
      ],
    ],
  },
  {
    slug: "hoc-toan-online",
    category: "tin-giao-duc",
    title: "Ba cách giúp con tập trung khi học Toán trực tuyến",
    date: "02/12/2026",
    photo: 4,
    summary:
      "Từ bàn học gọn gàng đến thói quen đặt câu hỏi ngay trong buổi học.",
    body: [
      [
        "Chuẩn bị trước giờ học",
        "Cùng con kiểm tra đường truyền, mở sẵn tài liệu và cất các thiết bị không cần thiết. Một tờ giấy nháp và cây bút nên luôn ở trong tầm tay.",
      ],
      [
        "Để con diễn đạt điều chưa hiểu",
        "Khuyến khích con ghi lại đúng bước mình đang vướng. Câu hỏi cụ thể như “Vì sao được phép chia cả hai vế ở đây?” sẽ giúp thầy cô biết nên giải thích từ đâu.",
      ],
      [
        "Kết thúc bằng một bài ngắn",
        "Hãy để con tự chọn một bài vừa học và trình bày lại cách giải. Phụ huynh có thể hỏi thêm liệu còn cách nào khác để tìm đáp số.",
      ],
    ],
  },
  {
    slug: "chuan-bi-len-lop-6",
    category: "tin-giao-duc",
    title: "Từ lớp 5 lên lớp 6: con cần chuẩn bị gì cho môn Toán?",
    date: "25/11/2026",
    photo: 5,
    summary:
      "Cách học thay đổi nhiều hơn lượng kiến thức. Ba thói quen nên tập từ sớm.",
    body: [
      [
        "Tập viết lời giải đầy đủ",
        "Ở THCS, con cần trình bày vì sao mỗi bước là đúng chứ không chỉ ghi đáp số. Phụ huynh có thể nhờ con giải thích bài làm như đang giảng cho một bạn khác.",
      ],
      [
        "Làm quen với việc tự học",
        "Mỗi môn có một giáo viên riêng và lượng bài tập về nhà nhiều hơn. Một thời gian biểu cố định cho môn Toán, dù chỉ 30 phút mỗi ngày, giúp con không bị dồn bài.",
      ],
      [
        "Giữ vững phân số và tỉ số",
        "Phân số, số thập phân và tỉ số phần trăm của lớp 5 là nền cho gần như toàn bộ Số học lớp 6. Nếu con còn lúng túng, mùa hè là lúc thích hợp để ôn lại.",
      ],
    ],
  },
  {
    slug: "tuyen-giao-vien-toan-thcs",
    category: "tin-tuyen-dung",
    title: "Tuyển giáo viên Toán THCS",
    date: "08/12/2026",
    photo: 1,
    summary: "Vị trí toàn thời gian hoặc bán thời gian, dạy các lớp 6 đến 9.",
    body: [
      [
        "Mô tả công việc",
        "Giảng dạy theo giáo án của bộ môn, chấm chữa bài trên App học tập và trao đổi với phụ huynh về tình hình học tập của học sinh sau mỗi tháng.",
      ],
      [
        "Yêu cầu",
        "Tốt nghiệp Sư phạm Toán hoặc ngành Toán, có ít nhất một năm kinh nghiệm đứng lớp. Ưu tiên ứng viên từng dạy lớp 9 và luyện thi vào lớp 10.",
      ],
      [
        "Cách ứng tuyển",
        "Gửi hồ sơ gồm sơ yếu lí lịch và một giáo án mẫu qua email của trung tâm, hoặc để lại thông tin tại trang Liên hệ. Ứng viên phù hợp sẽ được mời dạy thử một tiết.",
      ],
    ],
  },
  {
    slug: "tuyen-tro-giang-tieu-hoc",
    category: "tin-tuyen-dung",
    title: "Tuyển trợ giảng Toán Tiểu học",
    date: "20/11/2026",
    photo: 3,
    summary:
      "Phù hợp với sinh viên Sư phạm năm ba, năm tư yêu thích làm việc với trẻ.",
    body: [
      [
        "Mô tả công việc",
        "Hỗ trợ giáo viên trong giờ học, hướng dẫn học sinh làm bài theo nhóm nhỏ và chấm bài tập về nhà. Mỗi tuần từ hai đến bốn buổi chiều tối.",
      ],
      [
        "Yêu cầu",
        "Sinh viên ngành Sư phạm Tiểu học, Sư phạm Toán hoặc ngành gần. Kiên nhẫn, nói rõ ràng và có thể cam kết làm việc ít nhất một học kỳ.",
      ],
      [
        "Cách ứng tuyển",
        "Gửi sơ yếu lí lịch qua email của trung tâm hoặc để lại thông tin tại trang Liên hệ, ghi rõ các buổi có thể làm việc trong tuần.",
      ],
    ],
  },
].map((p) => ({ ...p, photo: "/images/campus/" + p.photo + ".webp" }));
export const categoryOf = (slug: string) =>
  newsCategories.find((c) => c.slug === slug)!;
const stamp = (d: string) => d.split("/").reverse().join("");
export const byDate = <T extends { date: string }>(list: T[]) =>
  [...list].sort((a, b) => stamp(b.date).localeCompare(stamp(a.date)));

// Các mục nhỏ, ít thay đổi: lưu trong data/content.json (xem lib/store.ts).
export const defaults = {
  site,
  banners,
  grades,
  terms,
  testSessions,
};
export type Content = typeof defaults;

// Các loại bản ghi tăng dần theo thời gian: lưu trong SQLite, mỗi bản ghi một dòng
// (xem lib/records.ts). Dữ liệu dưới đây chỉ dùng để nạp lần đầu khi cơ sở dữ liệu còn trống.
export const seeds = { posts, library, documents, teachers, schedules };
export type Post = (typeof posts)[number];
export type Lesson = (typeof library)[number];
export type Teacher = (typeof teachers)[number];
export type Schedule = (typeof schedules)[number];
