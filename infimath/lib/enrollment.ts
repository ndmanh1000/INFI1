import { formats, type Schedule } from "./content";

export type RequestData = {
  name: string;
  phone: string;
  grade: string;
  mode: string;
  classCode: string;
  note: string;
  // Đăng ký test năng lực gửi thêm ba trường dưới đây.
  kind?: string;
  student?: string;
  slot?: string;
};
export const localDemo = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
// data: lịch học và các đợt test hiện có, để kiểm tra lựa chọn của người gửi.
export function validate(
  form: RequestData,
  {
    schedules,
    testSessions,
  }: { schedules: Schedule[]; testSessions: string[] },
) {
  if (
    !form ||
    ![
      form.name,
      form.phone,
      form.grade,
      form.mode,
      form.classCode,
      form.note,
    ].every((s) => typeof s === "string")
  )
    return "Thông tin chưa đầy đủ.";
  if (form.name.trim().length < 2 || form.name.length > 90)
    return "Vui lòng nhập họ tên từ 2 đến 90 ký tự.";
  if (!/^(?:0|\+84)[35789]\d{8}$/.test(form.phone.replace(/[ .-]/g, "")))
    return "Vui lòng nhập số di động Việt Nam hợp lệ.";
  if (form.kind === "test") {
    if (
      typeof form.student !== "string" ||
      form.student.trim().length < 2 ||
      form.student.length > 90
    )
      return "Vui lòng nhập họ tên học sinh từ 2 đến 90 ký tự.";
    if (
      !/^(?:[1-9]|1[0-2])$/.test(form.grade) ||
      !(formats as readonly string[]).includes(form.mode)
    )
      return "Vui lòng chọn khối lớp và hình thức test.";
    if (!testSessions.includes(form.slot || ""))
      return "Vui lòng chọn đợt test.";
  } else if (
    !schedules.some(
      (s) =>
        s.grade.toString() === form.grade &&
        s.mode === form.mode &&
        (!form.classCode || form.classCode === s.code),
    )
  )
    return "Vui lòng chọn khối lớp và hình thức học phù hợp.";
  if (form.note.length > 500) return "Lời nhắn không quá 500 ký tự.";
  return "";
}
