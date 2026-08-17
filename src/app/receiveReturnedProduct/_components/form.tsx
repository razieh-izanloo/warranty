import { FormDataType, FormProps } from "../../../types/typeForm";
import { BtnSubmit } from "./btnSubmit";
import { fields } from "./itemsInput";

export const Form = (props: FormProps) => {
  const { handleSubmit, formData, setFormData, isLoading, setError } =
    props;

  // handle input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 md:p-10">
      <div
        className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        gap-6
                      "
      >
        {fields.map((field) => (
          <div
            key={field.id}
            className={`
                            flex
                            flex-col
                            gap-3
                            ${field.full ? "md:col-span-2" : ""}
                          `}
          >
            {/* Label */}
            <label
              htmlFor={field.id}
              className="
                              font-bold
                              text-[#222]
                            "
            >
              {field.label}
            </label>

            {/* Input */}
            {field.type === "textarea" ? (
              <textarea
                id={field.id}
                rows={5}
                value={formData[field.id as keyof FormDataType] ?? ""}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="
                                w-full
                                rounded-2xl
                                border
                                border-gray-300
                                bg-white
                                px-5
                                py-4
                                text-sm
                                outline-none
                                transition-all
                                duration-300
                                focus:border-orange-500
                                focus:ring-4
                                focus:ring-orange-100
                                resize-none
                              "
              />
            ) : (
              <input
                type="text"
                id={field.id}
                value={formData[field.id as keyof FormDataType] ?? ""}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="
                                w-full
                                h-14
                                rounded-2xl
                                border
                                border-gray-300
                                bg-white
                                px-5
                                text-sm
                                outline-none
                                transition-all
                                duration-300
                                focus:border-orange-500
                                focus:ring-4
                                focus:ring-orange-100
                              "
              />
            )}
          </div>
        ))}
        {/* Select */}
        <div className="flex flex-col gap-3 md:col-span-2">
          <label className="font-bold text-[#222]" htmlFor="type_guaranty">
            نوع گارانتی
          </label>

          <select
            onChange={(e) => {
              setFormData((prev) => ({
                ...prev,
                type_guaranty: e.target.value,
              }));
            }}
            id="type_guaranty"
  value={formData.type_guaranty ?? "1"}
            className="
                            w-full
                            h-14
                            rounded-2xl
                            border
                            border-gray-300
                            bg-white
                            px-5
                            text-sm
                            text-gray-700
                            outline-none
                            transition-all
                            duration-300
                            focus:border-orange-500
                            focus:ring-4
                            focus:ring-orange-100
                          "
          >
            <option value="1">طلائی</option>
            <option value="2">نقره ای</option>
            <option value="3">خدمات پس از فروش</option>
          </select>
        </div>

        <BtnSubmit isLoading={isLoading} />
      </div>
    </form>
  );
};
