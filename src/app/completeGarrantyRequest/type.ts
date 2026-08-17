import { Dispatch, SetStateAction } from "react";

export type FormDataType = {
  fullName: string;
  phoneNumber: string;
  partNumber: string;
  serialNumber: string;
  address: string;
  descProblem: string;
  desc: string;
  typeGaranty: string;
};

export type FormProps = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  formData: FormDataType;
  setFormData: Dispatch<SetStateAction<FormDataType>>;
  isLoading: boolean;
  setError:  Dispatch<SetStateAction<string>>;
  error: string;
};