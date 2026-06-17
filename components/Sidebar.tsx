"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  LayoutGrid,
  Star,
  LifeBuoy,
  Settings,
  LogOut,
} from "lucide-react";
import clsx from "clsx";
import { tickets, reviews } from "@/lib/mockData";

const menu = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/categories", label: "Categories", icon: LayoutGrid },
];

const opsMenu = [
  { href: "/reviews", label: "Reviews", icon: Star },
  { href: "/support", label: "Support Tickets", icon: LifeBuoy },
];

const settingsMenu = [
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("shejain_admin_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser({ name: "Admin", email: "admin@shejain.com" });
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("shejain_admin_auth");
    localStorage.removeItem("shejain_admin_user");
    router.replace("/login");
  };

  const flaggedCount = reviews.filter((r) => r.status === "flagged").length;
  const openTicketsCount = tickets.filter((t) =>
    ["open", "in_progress"].includes(t.status)
  ).length;

  const badges: Record<string, number> = {
    "/reviews": flaggedCount,
    "/support": openTicketsCount,
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white px-5 py-6 border-r border-gray-100">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 grid place-items-center shadow-lg shadow-brand-500/30">
          <span className="text-white font-bold">S</span>
        </div>
        <div>
          <div className="text-base font-bold text-gray-900 leading-tight">SheJain</div>
          <div className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">
            Admin
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto space-y-5 -mx-1 px-1">
        <SidebarSection title="Menu" items={menu} pathname={pathname} badges={badges} />
        <SidebarSection title="Operations" items={opsMenu} pathname={pathname} badges={badges} />
        <SidebarSection title="Tools" items={settingsMenu} pathname={pathname} badges={badges} />
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 grid place-items-center text-white text-sm font-semibold shrink-0">
            {(user?.name ?? "A").charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">
              {user?.name ?? "Admin"}
            </div>
            <div className="text-[11px] text-gray-500 truncate">
              {user?.email ?? "admin@shejain.com"}
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
      </div>
    </aside>
  );
}

function SidebarSection({
  title,
  items,
  pathname,
  badges,
}: {
  title: string;
  items: { href: string; label: string; icon: React.ElementType }[];
  pathname: string;
  badges: Record<string, number>;
}) {
  return (
    <div>
      <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
        {title}
      </div>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const badge = badges[item.href];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition",
                active
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              )}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1">{item.label}</span>
              {badge ? (
                <span
                  className={clsx(
                    "min-w-[20px] h-5 px-1.5 grid place-items-center text-[11px] font-semibold rounded-full",
                    active
                      ? "bg-white text-brand-600"
                      : "bg-red-500 text-white"
                  )}
                >
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
