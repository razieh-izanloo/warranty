export const MsgError = (props: { msg: string }) => {
  const { msg } = props;

  return (
    <div className="md:col-span-2">
      <div
        className="
                      bg-red-50
                      border
                      border-red-200
                      text-red-600
                      rounded-2xl
                      px-4
                      py-3
                      text-sm
                      font-medium
                    "
      >
        {msg}
      </div>
    </div>
  );
};
