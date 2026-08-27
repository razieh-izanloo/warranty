"use client";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Filter,
  Eye,
  Edit,
  FileSpreadsheet,
} from "lucide-react";
import { ApiResponse } from "./type";
import { Header } from "./_components/header";
import Link from "next/link";
import moment from "moment-jalaali";
import Image from "next/image";
export default function GuaranteesPage() {
  const defaultFilters = {
    type_garanty: "",
    from_date: "",
    to_date: "",
    exactDate: "",
    search: "",
    status: "received",
  };

  const jalaliToGregorian = (jalaliDate: string) => {
    if (!jalaliDate) return null;

    const englishDate = jalaliDate.replace(/[۰-۹]/g, (d) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)),
    );

    const m = moment(englishDate, "jYYYY/jMM/jDD", true);

    return m.isValid() ? m.format("YYYY-MM-DD") : "";
  };

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [isInitialLoad] = useState(true);

  // const labelTypeGaranty: { [key: string]: string } = {
  //   "1": "طلائی",
  //   "2": "نقره ای",
  //   "3": "خدمات پس از فروش",
  // };

  const statusProduct: { [key: string]: { [key: string]: string } } = {
    received: { title: "دریافت شده", classes: "bg-blue-100 text-blue-700" },
    in_progress: {
      title: "در حال تعمیر",
      classes: "bg-yellow-100 text-yellow-700",
    },
    waiting_parts: {
      title: "در انتظار قطعه",
      classes: "bg-orange-100 text-orange-700",
    },
    completed: { title: "تعمیر شده", classes: "bg-green-100 text-green-700" },
    delivered: {
      title: "تحویل داده شده",
      classes: "bg-emerald-100 text-emerald-700",
    },
    cancelled: { title: "لغو شده", classes: "bg-red-100 text-red-700" },
  };

  const hasFilters =
    appliedFilters.search ||
    appliedFilters.status ||
    appliedFilters.type_garanty ||
    appliedFilters.from_date ||
    appliedFilters.to_date ||
    appliedFilters.exactDate;

  const { data, isLoading } = useQuery<ApiResponse>({
    queryKey: ["guarantees", page, appliedFilters],

    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),

        ...(appliedFilters.type_garanty
          ? { type_garanty: appliedFilters.type_garanty }
          : {}),
        ...(appliedFilters.status ? { status: appliedFilters.status } : {}),

        ...(appliedFilters.from_date
          ? { from_date: jalaliToGregorian(appliedFilters.from_date) ?? "" }
          : {}),

        ...(appliedFilters.to_date
          ? { to_date: jalaliToGregorian(appliedFilters.to_date) ?? "" }
          : {}),

        ...(appliedFilters.exactDate
          ? { exactDate: jalaliToGregorian(appliedFilters.exactDate) ?? "" }
          : {}),

        ...(appliedFilters.search ? { search: appliedFilters.search } : {}),
      });

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs?${params}`,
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

    enabled: isInitialLoad || !!hasFilters,

    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    retry: false,
  });

  useQuery<unknown>({
    queryKey: ["guarantees", page, appliedFilters],

    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs-export`,
      );

      if (!res.ok) {
        throw new Error("خطا در دریافت اطلاعات");
      }

      return res.json();
    },

    enabled: false,

    retry: false,
  });

  const { refetch } = useQuery<unknown>({
    queryKey: ["mmm"],

    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs-statistics`,
      );

      if (!res.ok) {
        throw new Error("خطا در دریافت اطلاعات");
      }

      return res.json();
    },

    retry: false,
  });

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;

    setPage(1);

    setFilters((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleExportExcel = async () => {
    try {
      const params = new URLSearchParams({
        ...(filters.type_garanty ? { type_garanty: filters.type_garanty } : {}),
        ...(filters.status ? { status: filters.status } : {}),
        ...(filters.search ? { search: filters.search } : {}),
        ...(filters.from_date
          ? { from_date: jalaliToGregorian(filters.from_date) ?? "" }
          : {}),
        ...(filters.to_date
          ? { to_date: jalaliToGregorian(filters.to_date) ?? "" }
          : {}),
      });

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs-export?${params}`,
      );

      if (!res.ok) {
        throw new Error("خطا در دریافت فایل");
      }

      const blob = await res.blob();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `repairs-${Date.now()}.xlsx`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    }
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header total={data?.result.total} />

        {/* Filters */}
        <div
          className="
            bg-white
            rounded-[28px]
            p-5
            md:p-8
            shadow-sm
            border
            border-gray-100
            mb-8
          "
        >
          {/* Title */}
          <div
            className="
              flex
              items-center
              gap-2
              mb-6
            "
          >
            <Filter
              className="
                text-orange-500
              "
            />

            <h2
              className="
                text-xl
                font-black
              "
            >
              فیلترها
            </h2>
          </div>

          {/* Filters Grid */}
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-5
              gap-5
            "
          >
            {/* Search */}
            <div className="lg:col-span-2">
              <label
                className="
                  text-sm
                  font-bold
                  mb-2
                  block
                "
              >
                جستجو
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  id="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="نام، شماره تماس، سریال ..."
                  className="
                    w-full
                    h-12
                    rounded-2xl
                    border
                    border-gray-300
                    pr-11
                    px-4
                    outline-none
                    focus:border-orange-500
                    focus:ring-4
                    focus:ring-orange-100
                    transition-all
                  "
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label
                className="
                  text-sm
                  font-bold
                  mb-2
                  block
                "
              >
                نوع گارانتی
              </label>

              <select
                id="type_garanty"
                value={filters.type_garanty}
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
              >
                {/* <option value="0">همه</option> */}

                <option value="1">طلائی</option>

                <option value="2">نقره ای</option>

                <option value="3">خدمات پس از فروش</option>
              </select>
            </div>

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
                value={filters.status}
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
              >
                <option value="received">دریافت شده</option>
                <option value="in_progress">در حال تعمیر</option>
                <option value="waiting_parts">در انتظار قطعه</option>
                <option value="completed">تعمیر شده</option>
                <option value="delivered">تحویل داده شده</option>
                <option value="cancelled">لغو شده</option>
              </select>
            </div>

            {/* From */}
            <div>
              <label
                className="
                  text-sm
                  font-bold
                  mb-2
                  block
                "
              >
                از تاریخ
              </label>

              <DatePicker
                calendar={persian}
                locale={persian_fa}
                value={filters.from_date}
                onChange={(date: any) =>
                  setFilters((prev) => ({
                    ...prev,
                    from_date: date?.format?.("YYYY/MM/DD") || "",
                  }))
                }
                inputClass="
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
              />
            </div>

            {/* To */}
            <div>
              <label
                className="
                  text-sm
                  font-bold
                  mb-2
                  block
                "
              >
                تا تاریخ
              </label>

              <DatePicker
                calendar={persian}
                locale={persian_fa}
                value={filters.to_date}
                onChange={(date: any) =>
                  setFilters((prev) => ({
                    ...prev,
                    to_date: date?.format?.("YYYY/MM/DD") || "",
                  }))
                }
                inputClass="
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
              />
            </div>
          </div>

          <div className="flex justify-center sm:justify-end gap-3 mt-6 flex-wrap text-[12px] sm:text-[14px]">
            <button
              type="button"
              onClick={handleExportExcel}
              disabled={isLoading}
              className="
      h-11
      px-2
      rounded-xl
      border
      border-green-200
      bg-green-50
      text-green-700
      hover:bg-green-100
      hover:border-green-300
      font-bold
      flex
      items-center
      gap-2
      transition
    "
            >
              <FileSpreadsheet size={18} />
              خروجی اکسل
            </button>

            <button
              onClick={() => {
                const isEmpty =
                  !filters.search &&
                  !filters.type_garanty &&
                  !filters.status &&
                  !filters.from_date &&
                  !filters.to_date &&
                  !filters.exactDate;

                if (isEmpty) return;

                setPage(1);

                setAppliedFilters(filters);
                // refetch();
              }}
              className="
 h-11
      px-2
      rounded-xl
      bg-orange-500
      hover:bg-orange-600
      text-white
      font-bold
      flex
      items-center
      gap-2
      transition
      shadow-sm
    "
              disabled={isLoading}
            >
              <Search size={18} />
              جستجو
            </button>

            <button
              onClick={() => {
                setFilters(defaultFilters);
                setAppliedFilters(defaultFilters);
                setPage(1);
              }}
              disabled={isLoading}
              className="
      h-11
      px-2
      rounded-xl
      border
      border-gray-300
      hover:border-orange-500
      hover:text-orange-500
      transition
      font-bold
    "
            >
              پاک کردن فیلترها
            </button>
          </div>
        </div>

        {/* Table */}
        <div
          className="
            bg-white
            rounded-[28px]
            shadow-sm
            border
            border-gray-100
            overflow-hidden
          "
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead
                className="
                  bg-gradient-to-r
                  from-orange-500
                  to-orange-600
                  sticky
                  top-0                 
                  text-white
                "
              >
                <tr>
                  <th className="py-5 px-3 text-right">نام و نام خانوادگی</th>

                  <th className="py-5 px-3 text-right">شماره تماس</th>

                  <th className="py-5 px-3 text-right">پارت نامبر</th>

                  <th className="py-5 px-3 text-right">سریال</th>

                  <th className="py-5 px-3 text-right">نوع گارانتی</th>

                  <th className="py-5 px-3 text-right">وضعیت</th>

                  <th className="py-5 px-3 text-right">تاریخ</th>

                  <th className="py-5 px-3 text-right">مشاهده</th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="flex justify-center items-center py-6">
                        <Image
                          src="/loadingSvg.svg"
                          width={100}
                          height={100}
                          alt="loading data"
                        />
                      </div>
                    </td>
                  </tr>
                ) : data?.result && data?.result.data?.length > 0 ? (
                  data.result.data.map((item) => (
                    <tr
                      key={item.customer.id}
                      className="
                        border-b
                        border-gray-100
                      odd:bg-white
                      even:bg-gray-50/50
                      hover:bg-orange-50
                        transition
                      "
                    >
                      <td className="p-5 font-semibold">
                        {item.customer.full_name}
                      </td>

                      <td className="p-5">{item.customer.phone_number}</td>

                      <td className="p-5">{item.part_number}</td>

                      <td className="p-5">{item.serial_number}</td>

                      <td className="p-5">{item.warranty_type.name}</td>

                      <td className="p-5">
                        <span
                          className={`
                            px-4
                            py-2
rounded-xl
shadow-sm
                            text-xs
                            font-bold
                            inline-flex
items-center
justify-center
min-w-[90px]
                            ${
                              statusProduct?.[
                                item.status as keyof typeof statusProduct
                              ].classes
                            }
                          `}
                        >
                          {
                            statusProduct?.[
                              item.status as keyof typeof statusProduct
                            ].title
                          }
                        </span>
                      </td>

                      <td className="p-5">
                        {moment(
                          item.customer.created_at.split("T")[0],
                          "YYYY-MM-DD",
                        ).format("jYYYY/jMM/jDD")}
                      </td>
                      <td className="p-5">
                        <Link href={`/sendProduct/${item.id}`}>
                          {item.status === "delivered" ? <Eye /> : <Edit />}
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="
                        text-center
                        py-16
                        text-gray-500
                      "
                    >
                      اطلاعاتی یافت نشد
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div
            className="
              flex
              items-center
              justify-center
              gap-3
              p-6
            "
          >
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="
                w-11
                h-11
                rounded-xl
                border
                border-gray-300
                flex
                items-center
                justify-center
                disabled:opacity-50
              "
            >
              <ChevronRight size={18} />
            </button>

            {Array.from({
              length: data?.totalPages || 1,
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`
                  w-11
                  h-11
                  rounded-xl
                  font-bold
                  transition
                  ${
                    page === index + 1
                      ? "bg-orange-500 text-white"
                      : "border border-gray-300"
                  }
                `}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={page === data?.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="
                w-11
                h-11
                rounded-xl
                border
                border-gray-300
                flex
                items-center
                justify-center
                disabled:opacity-50
              "
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
