import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchFolder, postFolder } from "../api/folders";
import Modal from "../design/components/Modal";
import type { Folder } from "../types";
import { showToast } from "../design/components/toast";

export default function FolderForm({ folder, onClose }: { folder?: Folder; onClose: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { register, handleSubmit } = useForm({
    defaultValues: { name: folder?.name || "", color: folder?.color || "#ff9f0f" },
  });

  async function save(form: object) {
    if (folder) await patchFolder(folder.id, form);
    else await postFolder(form);
  }

  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      queryClient.invalidateQueries();
      onClose();
      showToast(t("Сохранено"));
    },
  });

  return (
    <Modal title={folder ? t("Редактировать папку") : t("Добавить папку")} onClose={onClose} onSubmit={handleSubmit((form) => mutation.mutate(form))}>

        <div className="card grid gap-4">
          <label>
            {t("Название")} *
            <input {...register("name")} required maxLength={120} />
          </label>
          <label>
            {t("Цвет")}
            <input {...register("color")} type="color" className="h-14" />
          </label>
        </div>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
          <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        </div>
    </Modal>
  );
}
