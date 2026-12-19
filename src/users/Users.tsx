import { useState } from "react";
import { Search, Users as UsersIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getUser, getUsers } from "../api/user";
import type { User } from "../types";
import UserRow from "./UserRow";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Skeleton from "../design/components/Skeleton";

export default function Users() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const { data: me } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { data: users, isError } = useQuery<User[]>({ queryKey: ["users"], queryFn: getUsers });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!users) return <Skeleton className="h-64" />;

  const list = users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Пользователи")}</h1>

      <Card>
        <label className="search mb-5">
          <Search />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
        </label>

        <div className="row contact-row head">
          <p>{t("Имя пользователя")}</p>
          <p>{t("Роль")}</p>
          <p>{t("Дата регистрации")}</p>
          <p>{t("Статус")}</p>
          <p className="text-right">{t("Действия")}</p>
        </div>
        {list.length === 0 && <EmptyState icon={UsersIcon} text={t("Данные не найдены")} />}
        {list.map((user) => <UserRow key={user.id} user={user} isMe={user.id === me?.id} />)}
      </Card>
    </div>
  );
}
