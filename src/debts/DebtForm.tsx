import { useState } from "react";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getContacts, patchContact, postContact } from "../api/contacts";
import { patchDebt, postDebt } from "../api/debts";
import { getFolders } from "../api/folders";
import FolderForm from "../folders/FolderForm";
import ModalTitle from "../layout/ModalTitle";
import { inputDate } from "../lib/format";
import type { Contact, Debt, Folder } from "../types";
import { debtSchema, type DebtFormData } from "./schema";

type Props = { debt?: Debt; direction?: string; name?: string; onClose: () => void };

export default function DebtForm({ debt, direction, name, onClose }: Props) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data: contacts = [] } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  let paid = 0;
  if (debt) paid = Number((debt.amount - debt.left).toFixed(2));

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(debtSchema),
    defaultValues: {
      name: debt?.contact_name || name || "",
      direction: debt?.direction || direction || "they_owe_me",
      amount: debt?.amount,
      due_date: inputDate(debt?.due_date),
      folder_id: debt?.folder_id || "",
      description: debt?.description || "",
    },
  });

  async function addDebt(form: DebtFormData) {
    let contact = contacts.find((item) => item.name.toLowerCase() === form.name.toLowerCase());
    if (!contact) contact = await postContact({ name: form.name });

    await postDebt({
      contact_id: contact?.id,
      direction: form.direction,
      amount: form.amount,
      currency: "TJS",
      due_date: form.due_date || undefined,
      description: form.description,
    });
    if (contact && form.folder_id) await patchContact(contact.id, { folder_id: form.folder_id });
  }

  async function editDebt(debt: Debt, form: DebtFormData) {
    let status = "pending";
    if (paid > 0) status = "partial";
    if (paid >= form.amount) status = "paid";

    await patchDebt(debt.id, {
      direction: form.direction,
      amount: form.amount,
      status: status,
      due_date: form.due_date || undefined,
      description: form.description,
    });
    if (form.folder_id) await patchContact(debt.contact_id, { folder_id: form.folder_id });
  }

  async function save(form: DebtFormData) {
    if (debt) await editDebt(debt, form);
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
        <ModalTitle title={debt ? t("Редактировать долг") : t("Добавить долг")} onClose={onClose} />

        <div className="card grid gap-4">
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
        </div>

        <div className="card grid gap-4">
          <label>
            {t("Сумма")}, TJS *
            <input {...register("amount")} placeholder={t("Введите сумму")} type="number" step="0.01" min={paid || 0.01} />
          </label>
          <p className="error">{t(errors.amount?.message || "")}</p>

          <label>
            {t("Срок возврата")}
            <input {...register("due_date")} type="date" required={!!debt?.due_date} />
          </label>
        </div>

        <div className="card grid gap-4">
          <p>{t("Папка")}</p>
          <div className="flex gap-3">
            {folders && (
              <select {...register("folder_id")} title={t("Папка")} className="mt-0">
                {!debt?.folder_id && <option value="">{t("Без папки")}</option>}
                {folders.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
              </select>
            )}
            <button type="button" onClick={() => setOpen(true)} title={t("Добавить папку")} className="icon-button"><Plus /></button>
          </div>

          <label>
            {t("Описание")}
            <input {...register("description")} maxLength={1000} />
          </label>
        </div>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
          <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        </div>
      </form>

      {open && <FolderForm onClose={() => setOpen(false)} />}
    </div>
  );
}
