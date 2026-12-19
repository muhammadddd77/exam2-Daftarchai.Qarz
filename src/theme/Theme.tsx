import { Moon, Palette, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { changeTheme } from "./changeTheme";
import Card from "../design/components/Card";

export default function Theme() {
  const { t } = useTranslation();

  return (
    <Card className="grid gap-5">
      <div className="flex items-center gap-4">
        <p className="icon-box bg-accent/15 text-accent"><Palette /></p>
        <h2 className="font-semibold">{t("Тема")}</h2>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={() => changeTheme("light")} className="tile light-option">
          <span className="block h-20 rounded-lg border border-slate-300 bg-[#eef0f3] p-3">
            <span className="block h-2 w-12 rounded bg-[#1c2f52]"></span>
            <span className="mt-2 block h-2 w-20 rounded bg-[#d5d9e0]"></span>
            <span className="mt-2 block h-2 w-8 rounded bg-[#ef8a17]"></span>
          </span>
          <span className="mt-2 flex items-center gap-2 px-1"><Sun className="size-5" /> {t("Светлая")}</span>
        </button>

        <button onClick={() => changeTheme("dark")} className="tile dark-option">
          <span className="block h-20 rounded-lg border border-slate-300 bg-[#161b26] p-3">
            <span className="block h-2 w-12 rounded bg-[#e8ebf0]"></span>
            <span className="mt-2 block h-2 w-20 rounded bg-[#2c3445]"></span>
            <span className="mt-2 block h-2 w-8 rounded bg-[#ef8a17]"></span>
          </span>
          <span className="mt-2 flex items-center gap-2 px-1"><Moon className="size-5" /> {t("Тёмная")}</span>
        </button>
      </div>
    </Card>
  );
}
