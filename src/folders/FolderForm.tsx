import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchFolder, postFolder } from "../api/folders";
import type { Folder } from "../types";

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
    },
  });

  return (
    <div className="modal">
      <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="modal-form">
        <h2 className="title">{t("Папка")}</h2>
        <label>
          {t("Название")}
          <input {...register("name")} required maxLength={120} />
        </label>
        <label>
          {t("Цвет")}
          <input {...register("color")} type="color" className="h-14" />
        </label>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
      </form>
    </div>
  );
}