"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { tickets as seed, SupportTicket, TicketStatus } from "@/lib/mockData";
import { Search, X } from "lucide-react";

const TABS: { value: TicketStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export default function SupportPage() {
  const [list, setList] = useState<SupportTicket[]>(seed);
  const [tab, setTab] = useState<TicketStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [drawer, setDrawer] = useState<SupportTicket | null>(null);
  const [reply, setReply] = useState("");

  const filtered = useMemo(() => {
    return list.filter((t) => {
      if (tab !== "all" && t.status !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        t.id.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [list, tab, query]);

  const counts = useMemo(() => {
    return {
      all: list.length,
      open: list.filter((t) => t.status === "open").length,
      in_progress: list.filter((t) => t.status === "in_progress").length,
      resolved: list.filter((t) => t.status === "resolved").length,
      closed: list.filter((t) => t.status === "closed").length,
    };
  }, [list]);

  const updateStatus = (id: string, status: TicketStatus) => {
    setList((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status, lastUpdate: new Date().toISOString().slice(0, 10) }
          : t
      )
    );
    if (drawer?.id === id) {
      setDrawer({ ...drawer, status });
    }
  };

  const sendReply = () => {
    if (!drawer || !reply.trim()) return;
    updateStatus(drawer.id, "in_progress");
    setReply("");
    alert("Reply sent to customer (mock).");
  };

  return (
    <div>
      <PageHeader
        title="Support Tickets"
        subtitle="Customer-raised tickets routed here for resolution."
      />

      <div className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={
              tab === t.value
                ? "px-3 py-1.5 text-xs font-medium rounded-full bg-brand-600 text-white"
                : "px-3 py-1.5 text-xs font-medium rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }
          >
            {t.label}
            <span className="ml-1.5 opacity-75">{counts[t.value]}</span>
          </button>
        ))}
      </div>

      <div className="card p-4 mb-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tickets…"
            className="input pl-10"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="table-th">Ticket</th>
              <th className="table-th">Customer</th>
              <th className="table-th">Category</th>
              <th className="table-th">Priority</th>
              <th className="table-th">Status</th>
              <th className="table-th">Last Update</th>
              <th className="table-th text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="table-td">
                  <div className="font-medium text-gray-900">{t.subject}</div>
                  <div className="text-xs text-gray-500">{t.id}</div>
                </td>
                <td className="table-td">{t.customerName}</td>
                <td className="table-td">{t.category}</td>
                <td className="table-td">
                  <StatusBadge status={t.priority} />
                </td>
                <td className="table-td">
                  <StatusBadge status={t.status} />
                </td>
                <td className="table-td">{t.lastUpdate}</td>
                <td className="table-td text-right">
                  <button
                    onClick={() => setDrawer(t)}
                    className="btn-secondary text-xs px-3 py-1"
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-gray-500">
                  No tickets match the filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-20 flex">
          <div className="flex-1 bg-black/30" onClick={() => setDrawer(null)} />
          <div className="w-full max-w-lg bg-white shadow-2xl overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-base font-semibold text-gray-900">{drawer.id}</h3>
              <button
                onClick={() => setDrawer(null)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-5 space-y-4 flex-1">
              <div>
                <div className="text-xs text-gray-500 mb-1">Subject</div>
                <div className="text-base font-semibold text-gray-900">
                  {drawer.subject}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={drawer.status} />
                <StatusBadge status={drawer.priority} />
                <span className="badge bg-gray-100 text-gray-700">{drawer.category}</span>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <div className="text-xs text-gray-500 mb-1">From {drawer.customerName}</div>
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">
                  {drawer.message}
                </div>
              </div>
              <div>
                <label className="label">Reply to customer</label>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  className="input min-h-[120px]"
                  placeholder="Type your reply…"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 px-5 py-4 border-t border-gray-200">
              <button onClick={sendReply} className="btn-primary flex-1">
                Send Reply
              </button>
              <button
                onClick={() => updateStatus(drawer.id, "resolved")}
                className="btn-secondary"
              >
                Mark Resolved
              </button>
              <button
                onClick={() => updateStatus(drawer.id, "closed")}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
