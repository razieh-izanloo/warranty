import { Dispatch, SetStateAction } from "react";

export type FormDataType = {
  full_name: string;
  phone_number: string;
  part_number: string;
  serial_number: string;
  address: string;
  issue_description: string;
  notes: string;
  type_guaranty: string;
};

export type FormProps = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  formData: FormDataType;
  setFormData: Dispatch<SetStateAction<FormDataType>>;
  isLoading: boolean;
  setError:  Dispatch<SetStateAction<string>>;
};