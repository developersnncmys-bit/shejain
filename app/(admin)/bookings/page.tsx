"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import {
  bookings as seed,
  categories,
  Booking,
  BookingStatus,
} from "@/lib/mockData";
import { Search, Filter, X } from "lucide-react";

const STATUS_OPTIONS: { value: BookingStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function BookingsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [drawer, setDrawer] = useState<Booking | null>(null);

  const filtered = useMemo(() => {
    return seed.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (categoryFilter !== "all" && b.categoryId !== categoryFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.vendorName.toLowerCase().includes(q) ||
        b.categoryName.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, categoryFilter]);

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: seed.length };
    for (const s of STATUS_OPTIONS.map((o) => o.value)) {
      if (s === "all") continue;
      out[s] = seed.filter((b) => b.status === s).length;
    }
    return out;
  }, []);

  return (
    <div>
      <PageHeader
        title="Bookings"
        subtitle={`${seed.length} bookings across all customers and services.`}
      />

      <div className="flex flex-wrap gap-2 mb-4">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setStatusFilter(opt.value)}
            className={
              statusFilter === opt.value
                ? "px-3 py-1.5 text-xs font-medium rounded-full bg-brand-600 text-white"
                : "px-3 py-1.5 text-xs font-medium rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }
          >
            {opt.label}
            <span className="ml-1.5 opacity-75">{counts[opt.value] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="card p-4 mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, customer, vendor"
            className="input pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            className="input w-auto"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="table-th">Booking ID</th>
                <th className="table-th">Customer</th>
                <th className="table-th">Service</th>
                <th className="table-th">Scheduled</th>
                <th className="table-th">Amount</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="table-td font-medium text-gray-900">{b.id}</td>
                  <td className="table-td">{b.customerName}</td>
                  <td className="table-td">
                    <div>{b.categoryName}</div>
                    <div className="text-xs text-gray-500">by {b.vendorName}</div>
                  </td>
                  <td className="table-td">{b.scheduledFor}</td>
                  <td className="table-td">₹{b.amount.toLocaleString("en-IN")}</td>
                  <td className="table-td">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="table-td text-right">
                    <button
                      onClick={() => setDrawer(b)}
                      className="btn-secondary text-xs px-3 py-1"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-gray-500">
                    No bookings match the filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-20 flex">
          <div
            className="flex-1 bg-black/30"
            onClick={() => setDrawer(null)}
          />
          <div className="w-full max-w-md bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-base font-semibold text-gray-900">
                Booking {drawer.id}
              </h3>
              <button
                onClick={() => setDrawer(null)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Status</span>
                <StatusBadge status={drawer.status} />
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <Detail label="Customer" value={drawer.customerName} />
                <Detail label="Service" value={drawer.categoryName} />
                <Detail label="Vendor" value={drawer.vendorName} />
                <Detail label="Scheduled" value={drawer.scheduledFor} />
                <Detail label="Booked on" value={drawer.bookingDate} />
                <Detail label="Address" value={drawer.address} />
                <Detail label="Amount" value={`₹${drawer.amount.toLocaleString("en-IN")}`} />
                {drawer.notes && <Detail label="Notes" value={drawer.notes} />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-900 text-right font-medium">{value}</span>
    </div>
  );
}
