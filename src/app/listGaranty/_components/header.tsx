export const Header = (props: any) => {
  const { total } = props;
  return (
    <div
      className="
    flex
    flex-col
    lg:flex-row
    lg:items-center
    lg:justify-between
    gap-6
    mb-10
  "
    >
      <div>
        <h1
          className="
        text-3xl
        md:text-5xl
        font-black
        text-[#222]
      "
        >
          مدیریت گارانتی محصولات
        </h1>

        <p className="text-gray-500 mt-4">
          مشاهده، جستجو و مدیریت درخواست‌های گارانتی
        </p>
      </div>

      {/* Stats */}
      <div
        className="
      flex
      flex-wrap
      gap-4
    "
      >
        <div
          className="
        bg-white
        rounded-2xl
        px-6
        py-4
        shadow-sm
        border
        border-gray-100
        min-w-[140px]
      "
        >
          <div className="text-sm text-gray-500">کل درخواست‌ها</div>

          <div
            className="
          text-3xl
          font-black
          text-orange-500
          mt-1
        "
          >
            {total}
          </div>
        </div>

        <div
          className="
        bg-white
        rounded-2xl
        px-6
        py-4
        shadow-sm
        border
        border-gray-100
        min-w-[140px]
      "
        >
          <div className="text-sm text-gray-500">در انتظار</div>

          <div
            className="
          text-3xl
          font-black
          text-yellow-500
          mt-1
        "
          >
            18
          </div>
        </div>

        <div
          className="
        bg-white
        rounded-2xl
        px-6
        py-4
        shadow-sm
        border
        border-gray-100
        min-w-[140px]
      "
        >
          <div className="text-sm text-gray-500">انجام شده</div>

          <div
            className="
          text-3xl
          font-black
          text-green-500
          mt-1
        "
          >
            227
          </div>
        </div>
      </div>
    </div>
  );
};
