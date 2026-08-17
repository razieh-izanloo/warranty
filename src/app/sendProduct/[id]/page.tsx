"use client";

import { useEffect, useState } from "react";
import { CheckCircle, Wrench, Package } from "lucide-react";
import { useParams } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import moment from "moment-jalaali";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { allRepairs } from "@/sever/endpoints";
// repair_cost
export default function RepairReportPage() {
  const [faultyPart, setFaultyPart] = useState("");
  const [usedPart, setUsedPart] = useState("");
  const [status, setStatus] = useState("");
  const { id } = useParams();
  const router = useRouter();
  const [repairCost, setRepairCost] = useState<string | number>("");

  const { data } = useQuery<{
    result: {
      customer: { full_name: string; phone_number: string };
      part_number: string;
      serial_number: string;
      warranty_type: { name: string };
      created_at: string;
      issue_description: string;
      notes: string;
      status: string;
      faulty_parts: string;
      used_parts: string;
      repair_cost: number | string;
      warranty_type_id: number;
    };
  }>({
    queryKey: ["guaranty" + id],

    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${allRepairs}/${id}}`,
      );
      try {
        if (!res.ok) {
          throw new Error("خطا در دریافت اطلاعات");
        }
      } catch (err) {
        console.error("FETCH ERROR:", err);
        throw err;
      }

      return res.json();
    },

    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    retry: false,
  });

  useEffect(() => {
    if (data?.result?.status) {
      setStatus(data.result.status);
      setFaultyPart(data.result.faulty_parts);
      setUsedPart(data.result.used_parts);
      setRepairCost(data.result.repair_cost ?? "");
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${allRepairs}/${id}`,
        {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),
        },
      );

      if (!res.ok) {
        throw new Error("خطا در ثبت درخواست");
      }

      return res.json();
    },

    onSuccess: () => {
      toast.success(" گزارش تعمیرات با موفقیت ثبت شد");
      router.push("/listGaranty");
    },
  });

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { value } = e.target;
    setStatus(value);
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
        {/* Header */}
        <div className="mb-8 text-center">
          {data?.result.status === "delivered" && (
            <div
              className="
                inline-flex
                items-center
                gap-2
                px-5
                py-2
                rounded-full
                bg-green-100
                text-green-700
                font-bold
                mb-4
              "
            >
              <CheckCircle size={18} />
              تعمیر انجام شده
            </div>
          )}

          <h1
            className="
              text-4xl
              font-black
              text-gray-900
            "
          >
            گزارش نهایی تعمیر محصول
          </h1>

          <p
            className="
              text-gray-500
              mt-3
            "
          >
            اطلاعات محصول، وضعیت تعمیر و قطعات تعویض شده
          </p>

          <div
            className="
              w-20
              h-1
              bg-orange-500
              rounded-full
              mx-auto
              mt-4
            "
          />
        </div>

        {/* Main Card */}
        <div
          className="
            bg-white
            rounded-[28px]
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            border
            border-gray-100
            p-8
            space-y-8
          "
        >
          {/* Product Information */}
          <section>
            <h2
              className="
                text-xl
                font-black
                mb-6
                flex
                items-center
                gap-2
              "
            >
              <Package
                className="
                  text-orange-500
                "
              />
              اطلاعات مشتری و محصول
            </h2>

            <div
              className="
                grid
                md:grid-cols-2
                gap-5
              "
            >
              <InfoBox
                label="نام و نام خانوادگی"
                value={data?.result.customer.full_name || ""}
              />

              <InfoBox
                label="شماره تماس"
                value={data?.result.customer.phone_number || ""}
              />

              <InfoBox
                label="پارت نامبر"
                value={data?.result.part_number || ""}
              />

              <InfoBox
                label="شماره سریال"
                value={data?.result.serial_number || ""}
              />

              <InfoBox
                label="نوع گارانتی"
                value={data?.result?.warranty_type.name || ""}
              />

              <InfoBox
                label="تاریخ ثبت درخواست"
                value={moment(
                  data?.result?.created_at?.split("T")?.[0] || "",
                  "YYYY-MM-DD",
                ).format("jYYYY/jMM/jDD")}
              />
            </div>
          </section>

          {/* Issue Description */}
          <section>
            <h2
              className="
                text-xl
                font-black
                mb-4
              "
            >
              علت خرابی ثبت شده
            </h2>

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5
                leading-8
                text-gray-700
              "
            >
              {data?.result?.issue_description}
            </div>
          </section>
          {data?.result?.notes && (
            <section>
              <h2
                className="
                text-xl
                font-black
                mb-4
              "
              >
                توضیحات اضافه
              </h2>

              <div
                className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5
                leading-8
                text-gray-700
              "
              >
                {data?.result?.notes}
              </div>
            </section>
          )}
          {/* Repair Report */}
          <section>
            <h2
              className="
                text-xl
                font-black
                mb-6
                flex
                items-center
                gap-2
              "
            >
              <Wrench
                className="
                  text-orange-500
                "
              />
              گزارش واحد فنی
            </h2>

            <div
              className="
                grid
                md:grid-cols-2
                gap-5
              "
            >
              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                  "
                >
                  قطعه خراب
                </label>

                <input
                  value={faultyPart ?? ""}
                  onChange={(e) => setFaultyPart(e.target.value)}
                  placeholder="مثال: برد"
                  className="
                    w-full
                    h-12
                    rounded-2xl
                    border
                    border-gray-300
                    px-4
                    outline-none
                    focus:border-orange-500
                    focus:ring-4
                    focus:ring-orange-100
                    transition
                  "
                  disabled={data?.result.status === "delivered"}
                />
              </div>

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                  "
                >
                  قطعه مصرفی / تعویض شده
                </label>

                <input
                  value={usedPart ?? ""}
                  onChange={(e) => setUsedPart(e.target.value)}
                  placeholder="مثال: سیم"
                  className="
                    w-full
                    h-12
                    rounded-2xl
                    border
                    border-gray-300
                    px-4
                    outline-none
                    focus:border-orange-500
                    focus:ring-4
                    focus:ring-orange-100
                    transition
                  "
                  disabled={data?.result.status === "delivered"}
                />
              </div>
              {(data?.result.status === "delivered" ||
                status === "delivered") &&
                data?.result.warranty_type_id === 3 && (
                  <div>
                    <label
                      className="
        block
        text-sm
        font-bold
        mb-2
      "
                    >
                      هزینه تعمیر
                    </label>

                    <input
                      type="number"
                      value={repairCost}
                      onChange={(e) => setRepairCost(e.target.value)}
                      className="
        w-full
        h-12
        rounded-2xl
        border
        border-gray-300
        px-4
        outline-none
        focus:border-orange-500
        focus:ring-4
        focus:ring-orange-100
        transition
      "
                      disabled={data?.result.status === "delivered"}
                    />
                  </div>
                )}
              <div>
                <label
                  className="
                  text-sm
                  font-bold
                  mb-2
                  block
                "
                >
                  وضعیت محصول
                </label>
                <select
                  id="status"
                  value={status || data?.result.status}
                  onChange={handleFilterChange}
                  className="
                  w-full
                  h-12
                  rounded-2xl
                  border
                  border-gray-300
                  px-4
                  outline-none
                  focus:border-orange-500
                  focus:ring-4
                  focus:ring-orange-100
                "
                  disabled={data?.result.status === "delivered"}
                >
                  <option value="in_progress">در حال تعمیر</option>
                  <option value="received">دریافت شده</option>
                  <option value="waiting_parts"> در انتظار قطعه</option>
                  <option value="completed">تعمیر شده</option>
                  <option value="delivered">تحویل داده شده</option>
                  <option value="cancelled">لغو شد</option>
                </select>
              </div>
            </div>
          </section>
          {/* Footer */}
          {data?.result.status !== "delivered" && (
            <div
              className="
                pt-4
                border-t
                border-gray-100
                flex
                justify-end
              "
            >
              <button
                className="
                  h-12
                  px-8
                  rounded-2xl
                  bg-orange-500
                  hover:bg-orange-600
                  text-white
                  font-bold
                  transition
                  shadow-sm
                  hover:shadow-lg
                "
                onClick={() =>
                  mutation.mutate({
                    used_parts: usedPart,
                    faulty_parts: faultyPart,
                    status,
                    repair_cost: Number(repairCost),
                  })
                }
              >
                ثبت گزارش تعمیر
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label
        className="
          block
          text-sm
          font-bold
          mb-2
          text-gray-700
        "
      >
        {label}
      </label>

      <div
        className="
          h-12
          rounded-2xl
          border
          border-gray-200
          bg-gray-50
          px-4
          flex
          items-center
          text-gray-700
        "
      >
        {value}
      </div>
      <ToastContainer />
    </div>
  );
}
