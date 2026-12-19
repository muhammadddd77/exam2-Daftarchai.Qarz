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

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: contact?.name || "",
      phone: contact?.phone || "",
      email: contact?.email || "",
      note: contact?.note || "",
      folder_id: contact?.folder_id || "",
    },
  });

  const mutation = useMutation({
    mutationFn: (form: ContactFormData) => {
      const data = { ...form, email: form.email || undefined, folder_id: form.folder_id || null };
      return contact ? patchContact(contact.id, data) : postContact(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      onClose();
    },
  });

  return (
    <div className="modal">
      <form noValidate onSubmit={handleSubmit((form) => mutation.mutate(form))} className="modal-form">
        <ModalTitle title={contact ? t("Редактировать контакт") : t("Добавить контакт")} onClose={onClose} />

        <div className="card grid gap-4">
          <label>
            {t("Имя")} *
            <input {...register("name", { validate: (value) => value.trim() !== "" || t("Введите имя") })} aria-invalid={!!errors.name} maxLength={120} />
            <p className="error">{errors.name?.message}</p>
          </label>
          <label>
            {t("Телефон")}
            <input {...register("phone")} maxLength={40} />
          </label>
          <label>
            Email
            <input {...register("email", { required: contact?.email ? t("Введите правильный email") : false, pattern: { value: /^\S+@\S+\.\S+$/, message: t("Введите правильный email") } })} type="email" aria-invalid={!!errors.email} />
            <p className="error">{errors.email?.message}</p>
          </label>
          {folders && (
            <label>
              {t("Папка")}
              <select {...register("folder_id")}>
                <option value="">{t("Без папки")}</option>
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
  );
}
