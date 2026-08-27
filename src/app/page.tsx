"use client";

import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  CheckCircle2,
  Clock3,
  Coins,
  PackageCheck,
  PackageOpen,
  RefreshCcw,
  TrendingUp,
  Wrench,
  XCircle,
} from "lucide-react";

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

const numberFormatter = new Intl.NumberFormat("fa-IR");

function formatNumber(value: number | string) {
  const number = Number(value);

  if (Number.isNaN(number)) return value;

  return numberFormatter.format(number);
}

function formatPrice(value: number | string) {
  const number = Number(value);

  if (Number.isNaN(number)) return value;

  return `${numberFormatter.format(number)} تومان`;
}

function getPercent(value: number, total: number) {
  if (!total) return 0;

  return Math.round((value / total) * 100);
}

export default function StatsPage() {
  const { data, isLoading, isError, refetch } = useQuery<{
    result: StatsResponse;
  }>({
    queryKey: ["repairs-stats"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/repairs-statistics`
      );

      if (!res.ok) {
        throw new Error("Error fetching stats");
      }

      return res.json();
    },
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError || !data?.result) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#f7f8fa] px-4 py-6 md:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
              <XCircle className="h-7 w-7 text-red-500" />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              دریافت اطلاعات با خطا مواجه شد
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              امکان دریافت آمار تعمیرات وجود ندارد.
            </p>

            <button
              onClick={() => refetch()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <RefreshCcw className="h-4 w-4" />
              تلاش مجدد
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { summary, daily } = data.result;

  const maxDailyCount = Math.max(
    ...daily.map((item) => Number(item.count)),
    1
  );

  const statuses = [
    {
      title: "دریافت شده",
      value: summary.received,
      icon: PackageOpen,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      bar: "bg-blue-500",
    },
    {
      title: "در حال انجام",
      value: summary.in_progress,
      icon: Wrench,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      bar: "bg-amber-500",
    },
    {
      title: "در انتظار قطعه",
      value: summary.waiting_parts,
      icon: Clock3,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
      bar: "bg-orange-500",
    },
    {
      title: "تکمیل شده",
      value: summary.completed,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      bar: "bg-emerald-500",
    },
    {
      title: "تحویل شده",
      value: summary.delivered,
      icon: PackageCheck,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      bar: "bg-violet-500",
    },
    {
      title: "لغو شده",
      value: summary.cancelled,
      icon: XCircle,
      iconBg: "bg-red-50",
      iconColor: "text-red-500",
      bar: "bg-red-500",
    },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f8fa] px-4 py-6 md:px-8 md:py-8"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
                <BarChart3 className="h-5 w-5" />
              </div>

              <span className="text-sm font-medium text-orange-500">
                داشبورد مدیریت
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-gray-900 md:text-3xl">
              آمار تعمیرات
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              نمای کلی وضعیت درخواست‌های گارانتی و تعمیرات
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-xs text-gray-500">
              اطلاعات از سامانه گارانتی
            </span>
          </div>
        </section>

        {/* Main KPI */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MainStatCard
            title="کل درخواست‌ها"
            value={summary.total}
            icon={BarChart3}
            iconBg="bg-orange-50"
            iconColor="text-orange-500"
            description="مجموع درخواست‌های ثبت شده"
          />

          <MainStatCard
            title="دریافت شده"
            value={summary.received}
            icon={PackageOpen}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            description={`${getPercent(summary.received, summary.total)}٪ از کل درخواست‌ها`}
          />

          <MainStatCard
            title="در حال انجام"
            value={summary.in_progress}
            icon={Wrench}
            iconBg="bg-amber-50"
            iconColor="text-amber-600"
            description={`${getPercent(summary.in_progress, summary.total)}٪ از کل درخواست‌ها`}
          />

          <MainStatCard
            title="تکمیل شده"
            value={summary.completed}
            icon={CheckCircle2}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            description={`${getPercent(summary.completed, summary.total)}٪ از کل درخواست‌ها`}
          />
        </section>

        {/* Secondary Stats */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <SmallStatCard
            title="در انتظار قطعه"
            value={summary.waiting_parts}
            icon={Clock3}
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
          />

          <SmallStatCard
            title="تحویل شده"
            value={summary.delivered}
            icon={PackageCheck}
            iconBg="bg-violet-50"
            iconColor="text-violet-600"
          />

          <SmallStatCard
            title="لغو شده"
            value={summary.cancelled}
            icon={XCircle}
            iconBg="bg-red-50"
            iconColor="text-red-500"
          />

          <SmallStatCard
            title="میانگین هزینه"
            value={formatPrice(summary.avg_cost)}
            icon={Coins}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            isPrice
          />
        </section>

        {/* Chart + Finance */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Daily Chart */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">روند روزانه</h2>
                <p className="mt-1 text-xs text-gray-400">
                  تعداد درخواست‌های ثبت شده در هر روز
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
                <TrendingUp className="h-5 w-5 text-orange-500" />
              </div>
            </div>

            {daily.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-gray-400">
                اطلاعاتی برای نمایش وجود ندارد
              </div>
            ) : (
              <div className="overflow-x-auto pb-2">
                <div
                  className="flex min-w-[560px] items-end gap-3"
                  style={{ height: 280 }}
                >
                  {daily.map((item) => {
                    const count = Number(item.count);

                    const height =
                      count === 0
                        ? 4
                        : Math.max((count / maxDailyCount) * 210, 10);

                    const date = item.date?.slice(5) || "";

                    return (
                      <div
                        key={item.date}
                        className="flex h-full min-w-[38px] flex-1 flex-col items-center justify-end gap-2"
                      >
                        <div className="text-[11px] font-bold text-gray-700">
                          {formatNumber(count)}
                        </div>

                        <div
                          className="w-full max-w-[34px] rounded-t-xl bg-gradient-to-t from-orange-500 to-orange-400 transition-all duration-300 hover:from-orange-600 hover:to-orange-500"
                          style={{
                            height: `${height}px`,
                          }}
                          title={`${item.date}: ${count}`}
                        />

                        <span className="text-[10px] text-gray-400">
                          {date}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Finance */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">وضعیت مالی</h2>
                <p className="mt-1 text-xs text-gray-400">
                  خلاصه هزینه تعمیرات
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Coins className="h-5 w-5 text-emerald-600" />
              </div>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">کل هزینه تعمیرات</p>

              <p className="mt-3 text-2xl font-black tracking-tight text-gray-900 md:text-3xl">
                {formatPrice(summary.total_cost)}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gray-100 p-4">
                <p className="text-xs text-gray-400">میانگین هزینه</p>
                <p className="mt-2 text-sm font-bold text-gray-900">
                  {formatPrice(summary.avg_cost)}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4">
                <p className="text-xs text-gray-400">کل درخواست‌ها</p>
                <p className="mt-2 text-lg font-black text-gray-900">
                  {formatNumber(summary.total)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Status Overview */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6">
            <h2 className="font-bold text-gray-900">جزئیات وضعیت تعمیرات</h2>
            <p className="mt-1 text-xs text-gray-400">
              توزیع درخواست‌ها بر اساس وضعیت فعلی
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
            {statuses.map((status) => {
              const Icon = status.icon;
              const percent = getPercent(status.value, summary.total);

              return (
                <div key={status.title}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${status.iconBg}`}
                      >
                        <Icon className={`h-4 w-4 ${status.iconColor}`} />
                      </div>

                      <span className="text-sm font-medium text-gray-700">
                        {status.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">
                        {formatNumber(status.value)}
                      </span>

                      <span className="text-[11px] text-gray-400">
                        {formatNumber(percent)}٪
                      </span>
                    </div>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${status.bar}`}
                      style={{
                        width: `${percent}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Components                                                                 */
/* -------------------------------------------------------------------------- */

function MainStatCard({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  description,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>

        <span className="text-xs text-gray-400">آمار</span>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <p className="mt-1 text-3xl font-black tracking-tight text-gray-900">
          {formatNumber(value)}
        </p>

        <p className="mt-2 text-xs text-gray-400">{description}</p>
      </div>
    </div>
  );
}

function SmallStatCard({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  isPrice = false,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  isPrice?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md md:p-5">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs text-gray-400">{title}</p>

          <p
            className={`mt-1 font-black text-gray-900 ${
              isPrice ? "text-sm md:text-base" : "text-xl"
            }`}
          >
            {isPrice ? value : formatNumber(value)}
          </p>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f8fa] px-4 py-6 md:px-8 md:py-8"
    >
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="space-y-3">
          <div className="h-5 w-32 rounded bg-gray-200" />
          <div className="h-9 w-48 rounded bg-gray-200" />
          <div className="h-4 w-72 rounded bg-gray-200" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-40 rounded-2xl border border-gray-100 bg-white"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-20 rounded-2xl border border-gray-100 bg-white"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="h-[380px] rounded-2xl bg-white" />
          <div className="h-[380px] rounded-2xl bg-white" />
        </div>
      </div>
    </main>
  );
}