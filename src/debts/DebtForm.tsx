import { useState } from "react";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getContacts } from "../api/contacts";
import { getFolders } from "../api/folders";
import FolderForm from "../folders/FolderForm";
import AmountCalc from "../layout/AmountCalc";
import Modal from "../design/components/Modal";
import { inputDate } from "../lib/format";
import type { Contact, Debt, Folder } from "../types";
import { addDebt, editDebt } from "./saveDebt";
import { debtSchema, type DebtFormData } from "./schema";
import { showToast } from "../design/components/toast";
import Card from "../design/components/Card";
import Button from "../design/components/Button";

type Props = { debt?: Debt; direction?: string; name?: string; amount?: number; onClose: () => void };

export default function DebtForm({ debt, direction, name, amount, onClose }: Props) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data: contacts = [] } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  const paid = debt ? Number((debt.amount - debt.left).toFixed(2)) : 0;

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(debtSchema),
    defaultValues: {
      name: debt?.contact_name || name || "",
      direction: debt?.direction || direction || "they_owe_me",
      amount: debt?.amount || amount,
      due_date: inputDate(debt?.due_date),
      folder_id: debt?.folder_id || "",
      description: debt?.description || "",
    },
  });

  const mutation = useMutation({
    mutationFn: (form: DebtFormData) => (debt ? editDebt(debt, form) : addDebt(form)),
    onSuccess: () => {
      showToast(t("Сохранено"));
      onClose();
    },
    onSettled: () => queryClient.invalidateQueries(),
  });

  return (
    <>
      <Modal title={debt ? t("Редактировать долг") : t("Добавить долг")} onClose={onClose} onSubmit={handleSubmit((form) => mutation.mutate(form))}>

          <Card className="grid gap-4">
            <label>
              {t("Имя человека")} *
              <input {...register("name")} placeholder={t("Введите имя")} list="contacts" maxLength={120} readOnly={!!debt} />
            </label>
            <datalist id="contacts">
              {contacts.map((contact) => <option key={contact.id} value={contact.name} />)}
            </datalist>
            <p className="error">{t(errors.name?.message || "")}</p>

            <p>{t("Тип")} *</p>
            <div className="grid grid-cols-2 gap-3">
              <label className="type red">
                <input {...register("direction")} type="radio" value="i_owe_them" className="sr-only" /> {t("Я должен")}
              </label>
              <label className="type green">
                <input {...register("direction")} type="radio" value="they_owe_me" className="sr-only" /> {t("Мне должны")}
              </label>
            </div>
          </Card>

          <Card className="grid gap-4">
            <label>
              {t("Сумма")}, TJS *
              <div className="relative">
                <input {...register("amount")} placeholder={t("Введите сумму")} type="number" step="0.01" min={paid || 0.01} />
                <AmountCalc onApply={(amount) => setValue("amount", amount)} />
              </div>
            </label>
            <p className="error">{t(errors.amount?.message || "")}</p>

            <label>
              {t("Срок возврата")}
              <input {...register("due_date")} type="date" />
            </label>
          </Card>

          <Card className="grid gap-4">
            <p>{t("Папка")}</p>
            <div className="flex gap-3">
              {folders && (
                <select {...register("folder_id")} title={t("Папка")} className="mt-0">
                  <option value="">{t("Без папки")}</option>
                  {folders.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
                </select>
              )}
              <button type="button" onClick={() => setOpen(true)} title={t("Добавить папку")} className="icon-button"><Plus /></button>
            </div>

            <label>
              {t("Описание")}
              <input {...register("description")} maxLength={1000} />
            </label>
          </Card>

          {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
          <div className="modal-buttons">
            <Button type="button" onClick={onClose} color="white">{t("Отмена")}</Button>
            <Button disabled={mutation.isPending}>{t("Сохранить")}</Button>
          </div>
      </Modal>

      {open && <FolderForm onClose={() => setOpen(false)} />}
    </>
  );
}
