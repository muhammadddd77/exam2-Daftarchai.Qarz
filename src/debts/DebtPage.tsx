import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router";
import { deleteDebt, getDebts } from "../api/debts";
import type { Debt } from "../types";
import DebtRow from "./DebtRow";
import Payments from "./Payments";
import { showToast } from "../design/components/toast";
import Card from "../design/components/Card";
import Skeleton from "../design/components/Skeleton";

export default function DebtPage() {
  const { t } = useTranslation();
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: debts, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  const mutation = useMutation({
    mutationFn: deleteDebt,
    onSuccess: () => {
      navigate("/debts");
      showToast(t("Удалено"));
      queryClient.invalidateQueries();
    },
    onError: () => alert(t("Не удалось удалить")),
  });

  const debt = debts?.find((item) => item.id === id);
  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!debts) return <Skeleton className="h-64" />;
  if (!debt) return <p>{t("Долг не найден")}</p>;

  function onDelete() {
    if (confirm(t("Удалить долг?"))) mutation.mutate(id);
  }

  return (
    <div className="grid max-w-3xl gap-4">
      <h1 className="title">{t("Долг")}</h1>
      <Card>
        <DebtRow debt={debt} />
      </Card>

      <Payments debt={debt} />

      <button onClick={onDelete} className="mr-auto text-red-600">{t("Удалить долг")}</button>
    </div>
  );
}
