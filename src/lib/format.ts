import i18n from "i18next";
import type { Debt, Payment } from "../types";

export function countPaid(payments: Payment[]) {
  let paid = 0;
  for (const payment of payments) {
    paid = paid + payment.amount;
  }
  return Number(paid.toFixed(2));
}

export function sumLeft(debts: Debt[], direction: string) {
  let sum = 0;
  for (const debt of debts) {
    if (debt.direction === direction) sum = sum + debt.left;
  }
  return sum;
}

export function getNet(debts: Debt[]) {
  return sumLeft(debts, "they_owe_me") - sumLeft(debts, "i_owe_them");
}

export function getPercent(part: number, total: number) {
  if (total <= 0) return 0;
  return (part / total) * 100;
}

export function sumMonth(debts: Debt[], month: Date, direction: string) {
  let sum = 0;
  for (const debt of debts) {
    const date = new Date(debt.created_at);
    const sameMonth = date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
    if (sameMonth && debt.direction === direction) sum = sum + debt.amount;
  }
  return sum;
}

export function showNumber(amount: number) {
  return amount.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
}

export function showMoney(amount: number) {
  return showNumber(amount) + " TJS";
}

export function showDate(date: string | null) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString(i18n.language, { day: "numeric", month: "short", year: "numeric" });
}

export function inputDate(date?: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("sv-SE");
}

export function isLate(date: string | null) {
  if (!date) return false;
  return inputDate(date) < new Date().toLocaleDateString("sv-SE");
}
