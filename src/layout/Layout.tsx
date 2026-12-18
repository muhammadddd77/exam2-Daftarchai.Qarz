import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Menu from "./Menu";

export default function Layout() {
  const isPhone = window.innerWidth < 768;
  const [open, setOpen] = useState(!isPhone);

  return (
    <div className="flex">
      <Menu open={open} onClose={() => setOpen(open && !isPhone)} />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header onMenu={() => setOpen(!open)} />
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
        <footer className="p-4 text-center text-sm text-slate-500">© 2026 Debt Tracker</footer>
      </div>
    </div>
  );
}
