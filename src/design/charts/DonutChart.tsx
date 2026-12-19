import { useState } from "react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import CountUp from "../../layout/CountUp";
import { showNumber } from "../../lib/format";
import type { Debt } from "../../types";

type Person = { id: string; name: string; sum: number };
type Props = { debts: Debt[]; title: string; empty: string; icon: ReactNode; color: string };

const shades = [1, 0.75, 0.55, 0.38, 0.22];

function sumByPerson(debts: Debt[]) {
  const people: Person[] = [];
  for (const debt of debts) {
    const person = people.find((item) => item.id === debt.contact_id);
    if (person) {
      person.sum = person.sum + debt.left;
    } else {
      people.push({ id: debt.contact_id, name: debt.contact_name, sum: debt.left });
    }
  }
  people.sort((a, b) => b.sum - a.sum);
  return people;
}

function getTopPeople(people: Person[], othersName: string) {
  const list = people.slice(0, 4);
  let others = 0;
  for (const person of people.slice(4)) others = others + person.sum;
  if (others > 0) list.push({ id: "others", name: othersName, sum: others });
  return list;
}

function makeSlices(list: Person[], total: number) {
  let start = 0;
  const slices = [];
  for (const person of list) {
    const percent = (person.sum / total) * 100;
    slices.push({ id: person.id, name: person.name, sum: person.sum, percent: percent, start: start });
    start = start + percent;
  }
  return slices;
}

export default function DonutChart({ debts, title, empty, icon, color }: Props) {
  const { t } = useTranslation();
  const [active, setActive] = useState("");

  let total = 0;
  for (const debt of debts) total = total + debt.left;

  const list = getTopPeople(sumByPerson(debts), t("Остальные"));
  const slices = makeSlices(list, total);

  let gap = 0;
  if (list.length > 1) gap = 0.7;

  return (
    <div className="card">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="mr-auto text-slate-500">{title}</h2>
        <p className="number"><CountUp value={total} /></p>
      </div>

      {list.length === 0 && <p className="mt-4 text-slate-500">{empty}</p>}
      {list.length > 0 && (
        <div className="pie-body">
          <svg viewBox="0 0 100 100" fill="none" className={"pie-chart " + color}>
            {slices.map((slice, i) => (
              <circle key={slice.id} cx="50" cy="50" r="25" pathLength="100" stroke="currentColor" strokeDasharray={Math.max(slice.percent - gap, 0.3) + " 100"} strokeDashoffset={-slice.start} opacity={shades[i]} onMouseEnter={() => setActive(slice.id)} onMouseLeave={() => setActive("")} className={active && active !== slice.id ? "slice off" : "slice"} />
            ))}
          </svg>

          <div className="min-w-52 flex-1">
            {slices.map((slice, i) => (
              <div key={slice.id} onMouseEnter={() => setActive(slice.id)} onMouseLeave={() => setActive("")} className={active === slice.id ? "person active" : "person"}>
                <span style={{ opacity: shades[i] }} className={"pie-dot " + color}></span>
                <p className="flex-1 truncate">{slice.name}</p>
                <b className="font-medium">{showNumber(slice.sum)}</b>
                <p className="w-10 text-right text-slate-500">{Math.round(slice.percent)}%</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
