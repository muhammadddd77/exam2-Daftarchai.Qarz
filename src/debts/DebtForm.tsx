import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getContacts, postContact } from "../api/contacts";
import { patchDebt, postDebt } from "../api/debts";
import { inputDate } from "../lib/format";
import type { Contact, Debt } from "../types";
import { debtSchema, type DebtFormData } from "./schema";

export default function DebtForm({ debt, onClose }: { debt?: Debt; onClose: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { data: contacts = [] } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });

  let paid = 0;
  if (debt) paid = Number((debt.amount - debt.left).toFixed(2));

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(debtSchema),
    defaultValues: {
      name: debt?.contact_name || "",
      direction: debt?.direction || "they_owe_me",
      amount: debt?.amount,
      due_date: inputDate(debt?.due_date),
      description: debt?.description || "",
    },
  });

  async function addDebt(form: DebtFormData) {
    let contact = contacts.find((item) => item.name.toLowerCase() === form.name.toLowerCase());
    if (!contact) contact = await postContact({ name: form.name });

    await postDebt({ ...form, contact_id: contact?.id, currency: "TJS", due_date: form.due_date || undefined });
  }

  async function editDebt(id: string, form: DebtFormData) {
    let status = "pending";
    if (paid > 0) status = "partial";
    if (paid >= form.amount) status = "paid";

    await patchDebt(id, { ...form, status: status, due_date: form.due_date || undefined });
  }

  async function save(form: DebtFormData) {
    if (debt) await editDebt(debt.id, form);
    else await addDebt(form);
  }

  const mutation = useMutation({
    mutationFn: save,
    onSuccess: onClose,
    onSettled: () => queryClient.invalidateQueries(),
  });

  return (
    <div className="modal">
      <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="modal-form">
        <h2 className="title">{debt ? t("Изменить долг") : t("Новый долг")}</h2>

        <label>
          {t("Имя человека")}
          <input {...register("name")} list="contacts" maxLength={120} readOnly={!!debt} />
        </label>
        <datalist id="contacts">
          {contacts.map((contact) => <option key={contact.id} value={contact.name} />)}
        </datalist>
        <p className="error">{t(errors.name?.message || "")}</p>

        <label>
          {t("Кто должен")}
          <select {...register("direction")}>
            <option value="they_owe_me">{t("Мне должны")}</option>
            <option value="i_owe_them">{t("Я должен")}</option>
          </select>
        </label>

        <label>
          {t("Сумма")}, TJS
          <input {...register("amount")} type="number" step="0.01" min={paid || 0.01} />
        </label>
        <p className="error">{t(errors.amount?.message || "")}</p>

        <label>
          {t("Срок возврата")}
          <input {...register("due_date")} type="date" required={!!debt?.due_date} />
        </label>

        <label>
          {t("Описание")}
          <input {...register("description")} maxLength={1000} />
        </label>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
      </form>
    </div>
  );
}