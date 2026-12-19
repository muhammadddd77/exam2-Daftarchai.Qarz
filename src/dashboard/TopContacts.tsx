import { Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getContacts } from "../api/contacts";
import { showNumber, sumLeft } from "../lib/format";
import type { Contact, Debt } from "../types";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Avatar from "../design/components/Avatar";

export default function TopContacts({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const { data: contacts = [] } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });

  const top = [];
  for (const contact of contacts) {
    const list = debts.filter((debt) => debt.contact_id === contact.id);
    const theyOweMe = sumLeft(list, "they_owe_me");
    const iOweThem = sumLeft(list, "i_owe_them");
    const total = theyOweMe - iOweThem;
    if (total !== 0) top.push({ id: contact.id, name: contact.name, total: total });
  }
  top.sort((a, b) => Math.abs(b.total) - Math.abs(a.total));

  return (
    <Card>
      <h2 className="subtitle">{t("Топ контактов")}</h2>
      {top.length === 0 && <EmptyState icon={Users} text={t("Данные не найдены")} />}
      {top.slice(0, 5).map((contact) => (
        <Link key={contact.id} to={"/contacts/" + contact.id} className="mt-4 flex items-center gap-3">
          <Avatar name={contact.name} light />
          <p className="flex-1 truncate">{contact.name}</p>
          <b className={contact.total > 0 ? "whitespace-nowrap text-green-600" : "whitespace-nowrap text-red-500"}>{showNumber(contact.total)}</b>
        </Link>
      ))}
    </Card>
  );
}
