import type { Debt, Payment } from "../types";

export function countPaid(payments: Payment[]) {
  let paid = 0;
  payments.forEach((payment) => (paid = paid + payment.amount));
  return Number(paid.toFixed(2));
}

export function sumLeft(debts: Debt[], direction: string) {
  let sum = 0;
  debts.forEach((debt) => {
    if (debt.direction === direction) sum = sum + debt.left;
  });
  return sum;
}

export function showMoney(amount: number) {
  return amount.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " TJS";
}

export function showDate(date: string | null) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("ru-RU");
}

export function inputDate(date?: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("sv-SE");
}

export function isLate(date: string | null) {
  if (!date) return false;
  return inputDate(date) < new Date().toLocaleDateString("sv-SE");
}
