"use client";

import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { FormDataType } from "../../types/typeForm";
import { Header } from "./_components/header";
import { Form } from "./_components/form";
import { ToastContainer, toast } from "react-toastify";

export default function ReceiveReturnedProduct() {
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormDataType>({
    full_name: "",
    phone_number: "",
    part_number: "",
    serial_number: "",
    address: "",
    issue_description: "",
    notes: "",
    type_guaranty: "1",
  });

  // mutation
  const mutation = useMutation({
    mutationFn: async (data: FormDataType) => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/repairs`, {
        method: "POST",
        // headers: {
        //   "Content-Type": "application/json",
        // },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("خطا در ثبت درخواست");
      }

      return res.json();
    },

    onSuccess: () => {
      toast.success("درخواست گارانتی با موفقیت ثبت شد");
      if (error) setError("");
      setFormData({
        full_name: "",
        phone_number: "",
        part_number: "",
        serial_number: "",
        address: "",
        issue_description: "",
        notes: "",
        type_guaranty: "1",
      });
    },

    onError: (error: Error) => {
      setError(error.message);
    },
  });

  // submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields: Array<keyof FormDataType> = [
      "full_name",
      "phone_number",
      "part_number",
      "serial_number",
      "address",
      "issue_description",
    ];

    const hasEmptyField = requiredFields.some(
      (field) => !formData[field]?.trim(),
    );

    if (hasEmptyField) {
      setError("لطفا تمامی فیلدهای ضروری را پر کنید");

      return;
    }

    mutation.mutate(formData);
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <div
      dir="rtl"
      className="
        min-h-screen
        bg-[#f5f5f5]
        py-10
        px-4
      "
    >
      <div className="max-w-6xl mx-auto">
        <Header />

        <div
          className="
            bg-white
            rounded-[28px]
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            border
            border-gray-100
            overflow-hidden
          "
        >
          <Form
            handleSubmit={handleSubmit}
            formData={formData}
            setFormData={setFormData}
            isLoading={mutation.isPending}
            setError={setError}
          />
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}
