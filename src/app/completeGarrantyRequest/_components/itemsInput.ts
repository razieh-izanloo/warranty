export const fields = [
  {
    label: "نام و نام خانوادگی",
    id: "fullName",
    placeholder: "نام و نام خانوادگی مشتری را وارد کنید",
  },
  {
    label: "شماره تماس",
    id: "phoneNumber",
    placeholder: "مثال: 09123456789",
  },
  {
    label: "پارت نامبر محصول",
    id: "partNumber",
    placeholder: "پارت نامبر محصول را وارد کنید",
  },
  {
    label: "شماره سریال محصول",
    id: "serialNumber",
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
    id: "descProblem",
    placeholder: "لطفا علت خرابی محصول را توضیح دهید...",
    type: "textarea",
    full: true,
  },
  {
    label: "توضیحات (اختیاری)",
    id: "desc",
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
