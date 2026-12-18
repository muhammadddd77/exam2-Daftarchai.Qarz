import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ModalTitle({ title, onClose }: { title: string; onClose: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between">
      <h2 className="subtitle">{title}</h2>
      <button type="button" onClick={onClose} title={t("Закрыть")} className="icon-button"><CircleX /></button>
    </div>
  );
}
