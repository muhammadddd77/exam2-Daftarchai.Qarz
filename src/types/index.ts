export type DebtDirection = 'they_owe_me' | 'i_owe_them'
export type DebtStatus = 'pending' | 'partial' | 'paid'

export interface User {
  id: string
  name: string
  email: string
  created_at: string
}

export interface Folder {
  id: string
  name: string
  color: string | null
  created_at: string
}

export interface Contact {
  id: string
  folder_id: string | null
  name: string
  phone: string | null
  email: string | null
  note: string | null
  created_at: string
}

export interface Debt {
  id: string
  contact_id: string
  direction: DebtDirection
  amount: number
  currency: string
  description: string | null
  due_date: string | null
  status: DebtStatus
  created_at: string
}

export interface Payment {
  id: string
  debt_id: string
  amount: number
  note: string | null
  paid_at: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}
