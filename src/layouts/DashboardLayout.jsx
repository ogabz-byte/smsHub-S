import { useState } from "react";
import {  NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

const userLinks = [
  ["/dashboard", "Dashboard"],
  ["/contacts", "Contacts"],
  ["/campaigns", "Campaigns"],
  ["/wallet", "Wallet"],
];
const adminLinks = [
  ["/admin", "Overview"],
  ["/admin/queues", "Queues"]
];
export default function DashboardLayout() {
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="bg-slate-50 min-h-screen md:flex">
      <aside className="bg-slate-900 p-4 text-white md:w-56 md:shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">SMSHub</h2>
          <button onClick={() => setOpen(!open)} className="md:hidden" aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav className={`${open ? "block" : "hidden"} mt-4 space-y-3 md:block`}>
      {(profile?.role === "admin" ? adminLinks : userLinks).map(([to, label]) => (
  <NavLink key={to} to={to} end={to === "/admin"} onClick={close}
    className={({ isActive }) => `block rounded-lg px-3 py-2 ${isActive ? "bg-indigo-600" : "hover:bg-slate-800"}`}>
    {label}
  </NavLink>
))}
          <button onClick={() => supabase.auth.signOut()} className="block text-red-300">
            Log out
          </button>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
}