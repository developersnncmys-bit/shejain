"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { reviews as seed, Review, ReviewStatus } from "@/lib/mockData";
import { Eye, EyeOff, Flag, Search } from "lucide-react";

const TABS: { value: ReviewStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "flagged", label: "Flagged" },
  { value: "visible", label: "Visible" },
  { value: "hidden", label: "Hidden" },
];

export default function ReviewsPage() {
  const [list, setList] = useState<Review[]>(seed);
  const [tab, setTab] = useState<ReviewStatus | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return list.filter((r) => {
      if (tab !== "all" && r.status !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        r.customerName.toLowerCase().includes(q) ||
        r.vendorName.toLowerCase().includes(q) ||
        r.comment.toLowerCase().includes(q)
      );
    });
  }, [list, tab, query]);

  const setStatus = (id: string, status: ReviewStatus) => {
    setList((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const counts = useMemo(() => {
    return {
      all: list.length,
      flagged: list.filter((r) => r.status === "flagged").length,
      visible: list.filter((r) => r.status === "visible").length,
      hidden: list.filter((r) => r.status === "hidden").length,
    };
  }, [list]);

  return (
    <div>
      <PageHeader
        title="Reviews & Ratings"
        subtitle="Moderate customer reviews. Hide spam, abuse or false complaints."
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
            placeholder="Search by customer, vendor or comment"
            className="input pl-10"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((r) => (
          <div key={r.id} className="card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
                    {r.customerName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{r.customerName}</div>
                    <div className="text-xs text-gray-500">
                      on {r.vendorName} · {r.categoryName} · {r.postedOn}
                    </div>
                  </div>
                </div>
                <div className="text-yellow-500 text-sm mb-2">
                  {"★".repeat(r.rating)}
                  <span className="text-gray-300">{"★".repeat(5 - r.rating)}</span>
                </div>
                <p className="text-sm text-gray-700">{r.comment}</p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <StatusBadge status={r.status} />
                <div className="flex gap-1">
                  <button
                    onClick={() => setStatus(r.id, "visible")}
                    title="Mark visible"
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setStatus(r.id, "hidden")}
                    title="Hide review"
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                  >
                    <EyeOff className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setStatus(r.id, "flagged")}
                    title="Flag for review"
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-10 text-center text-sm text-gray-500">
            No reviews match the filter.
          </div>
        )}
      </div>
    </div>
  );
}
