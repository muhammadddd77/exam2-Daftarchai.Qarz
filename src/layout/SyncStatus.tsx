import { CircleCheck, CircleX } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getSummary } from "../api/debts";

export default function SyncStatus() {
  const { t } = useTranslation();
  const { isError } = useQuery({ queryKey: ["summary"], queryFn: getSummary });

  if (isError) return <span title={t("Нет связи с сервером")} className="hidden text-red-600 sm:block"><CircleX /></span>;

  return <span title={t("Всё сохранено")} className="hidden text-green-600 sm:block"><CircleCheck /></span>;
}
