import { schedules } from "./content";

export type RequestData = {
  name: string;
  phone: string;
  grade: string;
  mode: string;
  classCode: string;
  note: string;
};
export const localDemo = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
export function validate(form: RequestData) {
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
  if (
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
