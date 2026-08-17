export const fields = [
  {
    label: "نام و نام خانوادگی",
    id: "full_name",
    placeholder: "نام و نام خانوادگی مشتری را وارد کنید",
  },
  {
    label: "شماره تماس",
    id: "phone_number",
    placeholder: "مثال: 09123456789",
  },
  {
    label: "پارت نامبر محصول",
    id: "part_number",
    placeholder: "پارت نامبر محصول را وارد کنید",
  },
  {
    label: "شماره سریال محصول",
    id: "serial_number",
    placeholder: "شماره سریال محصول را وارد کنید",
  },
  {
    label: "آدرس",
    id: "address",
    placeholder: "آدرس مشتری را وارد کنید",
    full: true,
  },
  {
    label: "علت خرابی",
    id: "issue_description",
    placeholder: "لطفا علت خرابی محصول را توضیح دهید...",
    type: "textarea",
    full: true,
  },
  {
    label: "توضیحات (اختیاری)",
    id: "notes",
    placeholder: "توضیحات بیشتر (اختیاری)...",
    type: "textarea",
    full: true,
  },
];

export const initialValue = {
  fullName: "",
  phoneNumber: "",
  partNumber: "",
  serialNumber: "",
  address: "",
  descProblem: "",
  desc: "",
};
