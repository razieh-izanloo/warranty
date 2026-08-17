export const BtnSubmit = (props: { isLoading: boolean }) => {
  const { isLoading } = props;
  
  return (
    <div className="md:col-span-2 pt-2">
      <button
        type="submit"
        disabled={isLoading}
        className="
                    w-full
                    h-14
                    rounded-2xl
                    bg-gradient-to-r
                    from-orange-500
                    to-orange-600
                    text-white
                    font-black
                    text-lg
                    shadow-lg
                    transition-all
                    duration-300
                    hover:scale-[1.01]
                    hover:shadow-orange-200
                    active:scale-[0.99]
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                  "
      >
        {isLoading ? "در حال ثبت..." : "تعمیرات انجام شد"}
      </button>
    </div>
  );
};
