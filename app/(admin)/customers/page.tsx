"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { customers as seed, Customer } from "@/lib/mockData";
import { Search, Filter, Download } from "lucide-react";

export default function CustomersPage() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [list, setList] = useState<Customer[]>(seed);
  const [query, setQuery] = useState(urlQuery);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blacklisted">("all");

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const filtered = useMemo(() => {
    return list.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
      );
    });
  }, [list, query, statusFilter]);

  const toggleBlacklist = (id: string) => {
    setList((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "active" ? "blacklisted" : "active" }
          : c
      )
    );
  };

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle={`${list.length} customers signed up on SheJain.`}
        action={
          <button className="btn-secondary">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        }
      />

      <div className="card p-4 mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, phone, email, city"
            className="input pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            className="input w-auto"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "active" | "blacklisted")
            }
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="blacklisted">Blacklisted</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="table-th">Customer</th>
                <th className="table-th">Contact</th>
                <th className="table-th">City</th>
                <th className="table-th">Joined</th>
                <th className="table-th">Bookings</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="table-td">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="table-td">
                    <div>{c.phone}</div>
                    <div className="text-xs text-gray-500">{c.email}</div>
                  </td>
                  <td className="table-td">
                    {c.city}
                    <div className="text-xs text-gray-500">{c.language}</div>
                  </td>
                  <td className="table-td">{c.joinedOn}</td>
                  <td className="table-td font-medium">{c.totalBookings}</td>
                  <td className="table-td">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="table-td text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/customers/${c.id}`} className="btn-secondary text-xs px-3 py-1">
                        View
                      </Link>
                      <button
                        onClick={() => toggleBlacklist(c.id)}
                        className={
                          c.status === "active"
                            ? "btn-danger text-xs px-3 py-1"
                            : "btn-secondary text-xs px-3 py-1"
                        }
                      >
                        {c.status === "active" ? "Blacklist" : "Unblock"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-gray-500">
                    No customers match the filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
