import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchContact, postContact } from "../api/contacts";
import { getFolders } from "../api/folders";
import ModalTitle from "../layout/ModalTitle";
import type { Contact, Folder } from "../types";

type ContactFormData = { name: string; phone: string; email: string; note: string; folder_id: string };

export default function ContactForm({ contact, onClose }: { contact?: Contact; onClose: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: contact?.name || "",
      phone: contact?.phone || "",
      email: contact?.email || "",
      note: contact?.note || "",
      folder_id: contact?.folder_id || "",
    },
  });

  async function save(form: ContactFormData) {
    const data = { ...form, email: form.email || undefined, folder_id: form.folder_id || undefined };
    if (contact) await patchContact(contact.id, data);
    else await postContact(data);
  }

  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      queryClient.invalidateQueries();
      onClose()
    },
  });

  return (
    <div className="modal">
      <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="modal-form">
        <ModalTitle title={contact ? t("Редактировать контакт") : t("Добавить контакт")} onClose={onClose} />

        <div className="card grid gap-4">
          <label>
            {t("Имя")} *
            <input {...register("name")} required maxLength={120} />
          </label>
          <label>
            {t("Телефон")}
            <input {...register("phone")} maxLength={40} />
          </label>
          <label>
            Email
            <input {...register("email")} type="email" required={!!contact?.email} />
          </label>
          {folders && (
            <label>
              {t("Папка")}
              <select {...register("folder_id")}>
                {!contact?.folder_id && <option value="">{t("Без папки")}</option>}
                {folders.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
              </select>
            </label>
          )}
          <label>
            {t("Заметка")}
            <textarea {...register("note")} rows={3} maxLength={1000} />
          </label>
        </div>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
          <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        </div>
      </form>
    </div>
  )
}