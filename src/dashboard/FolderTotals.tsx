import { Folder as FolderIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getFolders } from "../api/folders";
import { showNumber, sumLeft } from "../lib/format";
import type { Debt, Folder } from "../types";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";

export default function FolderTotals({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const { data: folders = [] } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  function getTotal(id: string) {
    const list = debts.filter((debt) => debt.folder_id === id);
    return sumLeft(list, "they_owe_me") - sumLeft(list, "i_owe_them");
  }

  return (
    <Card>
      <h2 className="subtitle">{t("Папки")}</h2>
      {folders.length === 0 && <EmptyState icon={FolderIcon} text={t("Данные не найдены")} />}
      {folders.slice(0, 5).map((folder) => (
        <div key={folder.id} className="mt-4 flex items-center gap-3">
          <FolderIcon fill={folder.color || "gray"} stroke="none" className="size-9 shrink-0" />
          <p className="flex-1 truncate">{folder.name}</p>
          <b className="whitespace-nowrap">{showNumber(getTotal(folder.id))}</b>
        </div>
      ))}
    </Card>
  );
}
