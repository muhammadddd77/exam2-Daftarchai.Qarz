import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchFolder, postFolder } from "../api/folders";
import Modal from "../design/components/Modal";
import type { Folder } from "../types";
import { showToast } from "../design/components/toast";
import Card from "../design/components/Card";
import Button from "../design/components/Button";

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

        <Card className="grid gap-4">
          <label>
            {t("Название")} *
            <input {...register("name")} required maxLength={120} />
          </label>
          <label>
            {t("Цвет")}
            <input {...register("color")} type="color" className="h-14" />
          </label>
        </Card>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="modal-buttons">
          <Button type="button" onClick={onClose} color="white">{t("Отмена")}</Button>
          <Button disabled={mutation.isPending}>{t("Сохранить")}</Button>
        </div>
    </Modal>
  );
}
