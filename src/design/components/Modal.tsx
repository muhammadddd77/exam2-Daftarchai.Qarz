import { useEffect, useRef } from "react";
import type { FormEventHandler, ReactNode } from "react";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import useEscape from "./useEscape";

type Props = {
  title: string;
  onClose: () => void;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  noValidate?: boolean;
  children: ReactNode;
};

export default function Modal({ title, onClose, onSubmit, noValidate, children }: Props) {
  const { t } = useTranslation();
  const box = useRef<HTMLDivElement>(null);
  useEscape(onClose);

  useEffect(() => {
    const first = box.current?.querySelector<HTMLElement>("input:not([type=hidden]), select, textarea");
    first?.focus();
  }, []);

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
      <div ref={box} className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <form noValidate={noValidate} onSubmit={onSubmit} className="modal-form">{content}</form>
      </div>
    );
  }

  return (
    <div ref={box} className="modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-form">{content}</div>
    </div>
  );
}
