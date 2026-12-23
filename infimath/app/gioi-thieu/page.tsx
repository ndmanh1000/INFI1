import { Intro, Teachers, Banner } from "@/components/Blocks";
export const metadata = { title: "Giới thiệu" };
export default function Page() {
  return (
    <>
      <Intro title="Về INFIMATH" desc="Tư duy không giới hạn" />
      <div className="wrap section about-grid">
        <div>
          <h2>Từ một câu hỏi nhỏ</h2>
          <p>
            “Vì sao khi nhân hai số âm, kết quả lại dương?” Một câu hỏi như vậy
            có thể mở đầu cả tiết Toán. Thầy cô cùng học sinh lập bảng, nhận ra
            quy luật rồi thử giải thích quy luật đó bằng phép tính.
          </p>
          <p>
            Ở INFIMATH, con được khuyến khích nêu dự đoán và chỉ ra điều mình
            chưa chắc chắn. Từ bài toán Tiểu học đến đề thi tốt nghiệp, lớp học
            luôn dành chỗ cho nhiều cách giải.
          </p>
          <p>
            Gia đình có thể chọn học trực tiếp hoặc trực tuyến và tham khảo tài
            liệu theo từng khối lớp.
          </p>
        </div>
        <img
          className="rounded-3xl"
          width="618"
          height="412"
          src="/images/campus/5.webp"
          alt="Giáo viên hướng dẫn học sinh tìm lời giải bài toán hình học"
        />
      </div>
      <section className="soft mb-16">
        <Teachers details />
      </section>
      <Banner />
    </>
  );
}
