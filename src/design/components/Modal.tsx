import type { FormEventHandler, ReactNode } from "react";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  title: string;
  onClose: () => void;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  noValidate?: boolean;
  children: ReactNode;
};

export default function Modal({ title, onClose, onSubmit, noValidate, children }: Props) {
  const { t } = useTranslation();

  const content = (
    <>
      <div className="flex items-center justify-between">
        <h2 className="subtitle">{title}</h2>
        <button type="button" onClick={onClose} title={t("Закрыть")} aria-label={t("Закрыть")} className="icon-button"><CircleX /></button>
      </div>
      {children}
    </>
  );

  if (onSubmit) {
    return (
      <div className="modal">
        <form noValidate={noValidate} onSubmit={onSubmit} className="modal-form">{content}</form>
      </div>
    );
  }

  return (
    <div className="modal">
      <div className="modal-form">{content}</div>
    </div>
  );
}
