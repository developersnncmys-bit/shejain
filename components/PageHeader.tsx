"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Search,
  X,
  CalendarCheck,
  LifeBuoy,
  Star,
  Check,
} from "lucide-react";
import { bookings, reviews, tickets } from "@/lib/mockData";

type NotifKind = "booking" | "ticket" | "review";

interface Notification {
  id: string;
  kind: NotifKind;
  title: string;
  body: string;
  href: string;
  createdAt: string;
}

const READ_KEY = "shejain_admin_read_notifications";

function buildNotifications(): Notification[] {
  const items: Notification[] = [];

  bookings
    .filter((b) => b.status === "pending")
    .forEach((b) =>
      items.push({
        id: `BK-${b.id}`,
        kind: "booking",
        title: "New booking awaiting confirmation",
        body: `${b.customerName} • ${b.categoryName} • ${b.scheduledFor}`,
        href: "/bookings",
        createdAt: b.bookingDate,
      })
    );

  tickets
    .filter((t) => t.status === "open" || t.status === "in_progress")
    .forEach((t) =>
      items.push({
        id: `TKT-${t.id}`,
        kind: "ticket",
        title:
          t.priority === "high"
            ? `High priority ticket: ${t.subject}`
            : `Support ticket: ${t.subject}`,
        body: `${t.customerName} • ${t.category}`,
        href: "/support",
        createdAt: t.lastUpdate,
      })
    );

  reviews
    .filter((r) => r.status === "flagged")
    .forEach((r) =>
      items.push({
        id: `RV-${r.id}`,
        kind: "review",
        title: `Flagged review (${r.rating}★) on ${r.vendorName}`,
        body: `${r.customerName}: "${r.comment.slice(0, 60)}${
          r.comment.length > 60 ? "…" : ""
        }"`,
        href: "/reviews",
        createdAt: r.postedOn,
      })
    );

  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function formatRelative(date: string): string {
  const today = new Date("2026-06-17");
  const d = new Date(date);
  const diff = Math.round(
    (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diff <= 0) return "today";
  if (diff === 1) return "yesterday";
  if (diff < 7) return `${diff}d ago`;
  return d.toLocaleDateString();
}

function KindIcon({ kind }: { kind: NotifKind }) {
  const cls = "w-3.5 h-3.5";
  if (kind === "booking")
    return (
      <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 grid place-items-center shrink-0">
        <CalendarCheck className={cls} />
      </div>
    );
  if (kind === "ticket")
    return (
      <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 grid place-items-center shrink-0">
        <LifeBuoy className={cls} />
      </div>
    );
  return (
    <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 grid place-items-center shrink-0">
      <Star className={cls} />
    </div>
  );
}

export default function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [notifOpen, setNotifOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const notifRef = useRef<HTMLDivElement | null>(null);

  const notifications = useMemo(() => buildNotifications(), []);
  const unreadCount = notifications.filter((n) => !readIds.has(n.id)).length;

  useEffect(() => {
    const raw = localStorage.getItem("shejain_admin_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser({ name: "Admin", email: "admin@shejain.com" });
      }
    }
    const readRaw = localStorage.getItem(READ_KEY);
    if (readRaw) {
      try {
        setReadIds(new Set(JSON.parse(readRaw) as string[]));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!notifOpen) return;
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setNotifOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [notifOpen]);

  const submitSearch = () => {
    const q = query.trim();
    if (!q) return;
    router.push(`/customers?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
  };

  const persistRead = (next: Set<string>) => {
    setReadIds(next);
    localStorage.setItem(READ_KEY, JSON.stringify(Array.from(next)));
  };

  const markOne = (id: string) => {
    const next = new Set(readIds);
    next.add(id);
    persistRead(next);
  };

  const markAll = () => {
    persistRead(new Set(notifications.map((n) => n.id)));
  };

  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="min-w-0">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        {action && <div className="mr-1">{action}</div>}

        {searchOpen ? (
          <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full pl-3 pr-1 h-8 shadow-sm">
            <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitSearch();
                if (e.key === "Escape") {
                  setSearchOpen(false);
                  setQuery("");
                }
              }}
              placeholder="Search customers…"
              className="bg-transparent outline-none text-xs w-44 placeholder-gray-400"
            />
            <button
              onClick={() => {
                setSearchOpen(false);
                setQuery("");
              }}
              className="w-6 h-6 grid place-items-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              title="Close search"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="w-8 h-8 grid place-items-center rounded-full bg-white border border-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition"
            title="Search"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        )}

        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={notifOpen}
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            className="relative w-8 h-8 grid place-items-center rounded-full bg-white border border-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 grid place-items-center text-[10px] font-semibold rounded-full bg-red-500 text-white ring-2 ring-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-[340px] sm:w-[380px] bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Notifications
                  </div>
                  <div className="text-[11px] text-gray-500">
                    {unreadCount > 0
                      ? `${unreadCount} unread`
                      : "You're all caught up"}
                  </div>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAll}
                    className="text-[11px] font-medium text-brand-600 hover:text-brand-700"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-50">
                {notifications.length === 0 && (
                  <div className="px-4 py-10 text-center text-sm text-gray-500">
                    No notifications yet.
                  </div>
                )}
                {notifications.map((n) => {
                  const isRead = readIds.has(n.id);
                  return (
                    <div
                      key={n.id}
                      className={
                        isRead
                          ? "flex items-start gap-3 px-4 py-3 hover:bg-gray-50"
                          : "flex items-start gap-3 px-4 py-3 bg-brand-50/40 hover:bg-brand-50"
                      }
                    >
                      <KindIcon kind={n.kind} />
                      <Link
                        href={n.href}
                        onClick={() => {
                          markOne(n.id);
                          setNotifOpen(false);
                        }}
                        className="flex-1 min-w-0 block"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={
                              isRead
                                ? "text-[13px] font-medium text-gray-700 truncate"
                                : "text-[13px] font-semibold text-gray-900 truncate"
                            }
                          >
                            {n.title}
                          </div>
                          {!isRead && (
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                          )}
                        </div>
                        <div className="text-[11px] text-gray-500 truncate mt-0.5">
                          {n.body}
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1">
                          {formatRelative(n.createdAt)}
                        </div>
                      </Link>
                      {!isRead && (
                        <button
                          onClick={() => markOne(n.id)}
                          title="Mark as read"
                          className="p-1 rounded-md text-gray-400 hover:text-brand-600 hover:bg-white shrink-0"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <div className="hidden sm:flex items-center gap-2 pl-1.5 ml-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 grid place-items-center text-white text-sm font-semibold">
            {(user?.name ?? "A").charAt(0)}
          </div>
          <div className="hidden md:block leading-tight">
            <div className="text-xs font-semibold text-gray-900">
              {user?.name ?? "Admin"}
            </div>
            <div className="text-[11px] text-gray-500">Super Admin</div>
          </div>
        </div>
      </div>
    </div>
  );
}
