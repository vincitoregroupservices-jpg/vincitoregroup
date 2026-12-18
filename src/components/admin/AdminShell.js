"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "dashboard", exact: true },
  { href: "/admin/projects", label: "Projects", icon: "apartment" },
  { href: "/admin/team", label: "Team Members", icon: "groups" },
];

export default function AdminShell({ user, logoutAction, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <div className="min-h-screen bg-gold-lighter/50 text-black-2">
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between bg-black-2 px-4 py-3">
        <button onClick={() => setOpen(true)} className="material-symbols-outlined text-gold cursor-pointer" aria-label="Open menu">
          menu
        </button>
        <span className="text-gold font-medium">Vincitore Admin</span>
        <span className="w-6" />
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-black-2 text-white flex flex-col transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-6 border-b border-white/10">
          <Image src="/vincitore-gold.png" alt="Vincitore Group" width={400} height={120} className="h-10 w-auto" />
          <p className="text-xs text-white/50 mt-2 tracking-widest uppercase">Admin Panel</p>
        </div>
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive(item) ? "bg-gold text-black-2 font-medium" : "text-white/80 hover:bg-white/10"
              }`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              {item.label}
            </Link>
          ))}
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl">open_in_new</span>
            View website
          </a>
        </nav>
        <div className="p-4 border-t border-white/10">
          <p className="text-sm font-medium truncate">{user?.name || "Admin"}</p>
          <p className="text-xs text-white/50 truncate mb-3">{user?.email}</p>
          <form action={logoutAction}>
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20 cursor-pointer">
              <span className="material-symbols-outlined text-lg">logout</span>
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">{children}</div>
      </main>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-black-1">{title}</h1>
        {description && <p className="text-sm text-black-3/70 mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}
