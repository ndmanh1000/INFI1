// Nội dung mẫu. Cập nhật lớp, nhân sự và dữ liệu liên hệ trước khi mở tuyển sinh.
export const site = {
  name: "INFIMATH",
  slogan: "Tư duy không giới hạn",
  email: "",
  phone: "",
  address: "",
  demo: true,
};

export const courses = [
  {
    slug: "toan-tieu-hoc",
    title: "Toán Tiểu học",
    range: "Lớp 1 – 5",
    grades: [1, 2, 3, 4, 5],
    icon: 0,
    bg: "#E1F7F0",
    tone: "#097766",
    outline:
      "Bắt đầu bằng trò chơi, hình vẽ và những tình huống gần gũi để con hiểu ý nghĩa của phép tính và tự tin trình bày bài giải.",
    topics: [
      "Cảm nhận số và tính nhẩm",
      "Nhận dạng hình, đo độ dài và diện tích",
      "Giải toán có lời văn bằng sơ đồ đoạn thẳng",
      "Suy luận từ quy luật, bảng và biểu đồ",
    ],
    teacher: 0,
    weeks: 16,
  },
  {
    slug: "luyen-thi-vao-6",
    title: "Luyện thi vào 6",
    range: "Lớp 4 – 5",
    grades: [4, 5],
    icon: 1,
    bg: "#FFF2D7",
    tone: "#9B590B",
    outline:
      "Hệ thống kiến thức tiểu học và rèn cách xử lý bài toán nhiều bước cho học sinh hướng tới kỳ thi tuyển sinh lớp 6.",
    topics: [
      "Tỉ số, phân số và phần trăm",
      "Chuyển động, thời gian và năng suất",
      "Diện tích hình ghép và bài toán đếm",
      "Luyện đề có giới hạn thời gian, chữa lỗi sai",
    ],
    teacher: 0,
    weeks: 12,
  },
  {
    slug: "toan-thcs",
    title: "Toán THCS",
    range: "Lớp 6 – 9",
    grades: [6, 7, 8, 9],
    icon: 2,
    bg: "#E4F2FF",
    tone: "#21629D",
    outline:
      "Chuyển từ tính toán sang lập luận, kết nối đại số với hình học qua các bài toán vừa sức và thử thách nâng cao.",
    topics: [
      "Số học và biểu thức đại số",
      "Phương trình và bài toán thực tế",
      "Vẽ hình, suy luận và chứng minh",
      "Đọc dữ liệu, giải bài toán xác suất",
    ],
    teacher: 1,
    weeks: 16,
  },
  {
    slug: "luyen-thi-vao-10",
    title: "Luyện thi vào 10",
    range: "Lớp 8 – 9",
    grades: [8, 9],
    icon: 4,
    bg: "#FFE7DB",
    tone: "#AB482E",
    outline:
      "Ôn theo chuyên đề, theo dõi nhóm lỗi thường gặp và rèn chiến thuật làm bài cho kỳ thi vào lớp 10.",
    topics: [
      "Biến đổi biểu thức chứa căn",
      "Hàm số, hệ phương trình và phương trình bậc hai",
      "Bài toán đường tròn và chứng minh tổng hợp",
      "Luyện đề và phân bổ thời gian làm bài",
    ],
    teacher: 2,
    weeks: 12,
  },
  {
    slug: "toan-thpt",
    title: "Toán THPT",
    range: "Lớp 10 – 12",
    grades: [10, 11, 12],
    icon: 3,
    bg: "#DEF6F9",
    tone: "#13667B",
    outline:
      "Củng cố các mạch kiến thức THPT, tập mô hình hóa bài toán thực tế và chuẩn bị cho kỳ thi tốt nghiệp.",
    topics: [
      "Đại số, hàm số và đồ thị",
      "Hình học không gian và tọa độ",
      "Xác suất, thống kê và ứng dụng",
      "Phân tích đề, kiểm tra và tối ưu cách giải",
    ],
    teacher: 3,
    weeks: 18,
  },
];
export const teachers = [
  {
    name: "Cô Nguyễn Minh Anh",
    subject: "Toán Tiểu học và luyện thi vào 6",
    bio: "Cô dùng que tính, tranh và sơ đồ để học sinh nhìn thấy mối quan hệ giữa các đại lượng. Mỗi bài học kết thúc bằng việc các em kể lại cách giải theo lời của mình.",
  },
  {
    name: "Thầy Trần Hoàng Nam",
    subject: "Toán THCS",
    bio: "Thầy bắt đầu từ các dự đoán và phản ví dụ. Học sinh thử nhiều cách tiếp cận trước khi lựa chọn lập luận gọn và chặt chẽ.",
  },
  {
    name: "Cô Lê Thu Hà",
    subject: "Luyện thi vào 10",
    bio: "Cô hướng dẫn học sinh phân tích đề, nhận diện dữ kiện quan trọng và ghi lại từng lỗi sai. Khi chữa bài, cả lớp cùng so sánh các phương án trình bày.",
  },
  {
    name: "Thầy Phạm Quốc Bảo",
    subject: "Toán THPT và ôn thi tốt nghiệp",
    bio: "Thầy kết nối công thức, đồ thị và dữ liệu thực tế. Những bài tập nhỏ giúp học sinh tự đánh giá phần kiến thức cần luyện thêm.",
  },
];
export const formats = ["Tại trung tâm", "Trực tuyến"] as const;
export const schedules = courses.flatMap((course, i) =>
  course.grades.flatMap((grade, g) =>
    formats.map((mode, m) => {
      const session = (g + i + m) % 3;
      return {
        code:
          ["TH", "LT6", "CS", "LT10", "PT"][i] + "-" + grade + (m ? "B" : "A"),
        slug: course.slug,
        grade,
        mode,
        days: ["Thứ 2 và thứ 5", "Thứ 3 và thứ 6", "Thứ 4 và thứ 7"][session],
        start: ["04/01/2027", "05/01/2027", "06/01/2027"][session],
        time: grade <= 5 ? "17:30 – 19:00" : "19:15 – 20:45",
      };
    }),
  ),
);
export const sheets = [
  { title: "Tìm hai số khi biết tổng và hiệu", grade: 4 },
  { title: "Phân số và phép tính", grade: 6 },
  { title: "Phương trình bậc hai", grade: 9 },
  { title: "Khảo sát hàm số", grade: 12 },
].map((x, i) => ({ ...x, href: "/tai-lieu/" + (i + 1) + ".pdf" }));

export const honors = [
  {
    year: "2026",
    name: "Nguyễn Khánh Linh",
    grade: "Lớp 5",
    prize: "Huy chương Vàng",
    event: "Giao lưu Toán tư duy",
  },
  {
    year: "2026",
    name: "Trần Minh Khang",
    grade: "Lớp 9",
    prize: "Điểm 10 môn Toán",
    event: "Kỳ thi vào lớp 10",
  },
  {
    year: "2026",
    name: "Lê Gia Hân",
    grade: "Lớp 8",
    prize: "Giải Nhất",
    event: "Thử thách hình học",
  },
  {
    year: "2025",
    name: "Phan Đức Anh",
    grade: "Lớp 6",
    prize: "Giải Nhất",
    event: "Đấu trường số học",
  },
  {
    year: "2025",
    name: "Bùi Hà My",
    grade: "Lớp 12",
    prize: "Điểm 10 môn Toán",
    event: "Kỳ thi tốt nghiệp THPT",
  },
  {
    year: "2025",
    name: "Mai Minh Trí",
    grade: "Lớp 4",
    prize: "Huy chương Bạc",
    event: "Giao lưu Toán tư duy",
  },
];
export const posts = [
  {
    slug: "lich-khai-giang",
    title: "Lịch khai giảng các lớp Toán học kỳ II",
    date: "18/12/2026",
    category: "Tuyển sinh",
    photo: 6,
    summary:
      "Các lớp từ lớp 1 đến lớp 12 có hai hình thức học, tại trung tâm và trực tuyến.",
    body: [
      [
        "Chọn lớp cho học kỳ mới",
        "Đợt khai giảng đầu tháng 1 có các lớp Toán theo khối và nhóm ôn thi vào 6, vào 10. Mỗi lớp có hai buổi học trong tuần. Học sinh có thể chọn khung giờ phù hợp với lịch chính khóa.",
      ],
      [
        "Cách đăng ký",
        "Mở lịch khai giảng, chọn khối và hình thức học. Sau khi tìm được lớp phù hợp, chọn Đăng ký và để lại số điện thoại của phụ huynh. Nếu phân vân giữa hai chương trình, hãy ghi thêm mục tiêu học tập để thầy cô hỗ trợ.",
      ],
    ],
  },
  {
    slug: "on-thi-vao-10",
    title: "Ôn thi vào lớp 10 thế nào để tránh lặp lại lỗi sai?",
    date: "10/12/2026",
    category: "Góc học tập",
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
  },
  {
    slug: "hoc-toan-online",
    title: "Ba cách giúp con tập trung khi học Toán trực tuyến",
    date: "02/12/2026",
    category: "Góc phụ huynh",
    photo: 2,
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
    slug: "so-do-doan-thang",
    title: "Vẽ sơ đồ đoạn thẳng để gỡ rối bài toán tổng và hiệu",
    date: "22/11/2026",
    category: "Góc học tập",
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
  },
];
