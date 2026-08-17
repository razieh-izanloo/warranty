"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { FormDataType } from "./type";
import { Header } from "./_components/header";
import { Form } from "./_components/form";

export default function CompleteGarrantyRequest() {
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormDataType>({
    fullName: "",
    phoneNumber: "",
    partNumber: "",
    serialNumber: "",
    address: "",
    descProblem: "",
    desc: "",
    typeGaranty: "",
  });

  // mutation
  const mutation = useMutation({
    mutationFn: async (data: FormDataType) => {
      const res = await fetch("/api/guarantee", {
        method: "POST",
        headers: {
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
      alert("درخواست گارانتی با موفقیت ثبت شد");

      setFormData({
        fullName: "",
        phoneNumber: "",
        partNumber: "",
        serialNumber: "",
        address: "",
        descProblem: "",
        desc: "",
        typeGaranty: "1",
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
      "fullName",
      "phoneNumber",
      "partNumber",
      "serialNumber",
      "address",
      "descProblem",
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
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
