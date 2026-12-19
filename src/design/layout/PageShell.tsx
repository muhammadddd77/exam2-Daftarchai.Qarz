import { useState } from "react";
import { Outlet } from "react-router";
import AddButton from "../../layout/AddButton";
import Toaster from "../components/Toaster";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function PageShell() {
  const isSmall = window.innerWidth < 1024;
  const [open, setOpen] = useState(!isSmall);

  return (
    <div className="flex">
      <Sidebar open={open} onClose={() => setOpen(open && !isSmall)} />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setOpen(!open)} />
        <main className="flex-1 p-4 md:px-6">
          <Outlet />
        </main>
        <footer className="p-4 pb-24 text-center text-sm text-slate-500">© 2026 Debt Tracker</footer>
      </div>

      <AddButton />
      <Toaster />
    </div>
  );
}
