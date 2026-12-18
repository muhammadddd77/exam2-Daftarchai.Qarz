export type User = {
  id: string;
  name: string;
  email: string;
  created_at: string;
};

export type Folder = {
  id: string;
  name: string;
  color: string | null;
};

export type Contact = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  note: string | null;
  folder_id: string | null;
};

export type Debt = {
  id: string;
  contact_id: string;
  contact_name: string;
  folder_id: string | null;
  direction: string;
  amount: number;
  left: number;
  description: string | null;
  due_date: string | null;
  status: string;
  created_at: string;
};

export type Payment = {
  id: string;
  amount: number;
  note: string | null;
  paid_at: string;
};

export type LastPayment = Payment & { debt: Debt };

export type Summary = {
  outstanding: { they_owe_me: number; i_owe_them: number; net_balance: number };
  counts: { pending: number; partial: number; paid: number; total: number };
  contacts_count: number;
  upcoming_due: Debt[];
};
