"use client";

import { useQuery } from "@tanstack/react-query";

type Summary = {
  total: number;
  received: number;
  in_progress: number;
  waiting_parts: number;
  completed: number;
  delivered: number;
  cancelled: number;
  total_cost: string;
  avg_cost: string;
};

type Daily = {
  date: string;
  count: number;
};

type StatsResponse = {
  summary: Summary;
  daily: Daily[];
};

export default function StatsPage() {
  const { data, isLoading, isError } = useQuery<any>({
    queryKey: ["repairs-stats"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs-statistics`
      );

      if (!res.ok) throw new Error("Error fetching stats");

      return res.json();
    },
  });

  console.log(data)

  if (isLoading) {
    return (
      <div className="p-6 grid gap-4 animate-pulse">
        <div className="h-24 bg-gray-200 rounded-xl" />
        <div className="h-40 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (isError || !data) {
    return <div className="p-6 text-red-500">خطا در دریافت اطلاعات</div>;
  }

  const { summary, daily } = data.result;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold">📊 آمار تعمیرات</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="کل" value={summary.total} />
        <Card title="دریافت شده" value={summary.received} />
        <Card title="در حال انجام" value={summary.in_progress} />
        <Card title="در انتظار قطعه" value={summary.waiting_parts} />
        <Card title="تکمیل شده" value={summary.completed} />
        <Card title="تحویل شده" value={summary.delivered} />
        <Card title="لغو شده" value={summary.cancelled} />
        <Card title="میانگین هزینه" value={`${summary.avg_cost}`} />
      </div>

      {/* Cost Section */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500 mb-2">💰 کل هزینه</h2>
          <p className="text-2xl font-bold">{summary.total_cost}</p>
        </div>
      </div>

      {/* Simple Chart */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="mb-4 font-semibold">📅 روند روزانه</h2>

        <div className="flex items-end gap-2 h-40">
          {daily.map((d: any) => (
            <div key={d.date} className="flex flex-col items-center flex-1">
              <div
                className="bg-blue-500 w-6 rounded-t"
                style={{
                  height: `${d.count * 20}px`,
                }}
              />
              <span className="text-[10px] mt-1 text-gray-500 rotate-45">
                {d.date.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Card Component */
function Card({ title, value }: { title: string; value: number | string }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-xl font-bold mt-1">{value}</p>
    </div>
  );
}