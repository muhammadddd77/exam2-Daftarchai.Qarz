import { useState, type ReactNode } from "react";
import { EllipsisVertical } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Actions({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(true)} title={t("Действия")} aria-label={t("Действия")} className="icon-button text-accent"><EllipsisVertical /></button>

      {open && (
        <div onClick={() => setOpen(false)}>
          <div className="fixed inset-0 z-20"></div>
          <div className="actions">{children}</div>
        </div>
      )}
    </div>
  );
}
