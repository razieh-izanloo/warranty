export type GuaranteeItem = {
  customer: {
    id: number;
    full_name: string;
    phone_number: string;
    type_garanty: string;
    created_at: string;
  };
  status: string;
  serial_number: string;
  warranty_type: { name: string };
  part_number: string;
  id: number;
};

export type ApiResponse = {
  totalPages: number;
  result: { data: GuaranteeItem[],
    total: number;
  };
};
