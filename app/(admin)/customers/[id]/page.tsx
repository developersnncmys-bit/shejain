"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  Calendar,
  Languages,
  ShoppingBag,
  IndianRupee,
  Star,
  LifeBuoy,
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { bookings, customers, reviews, tickets } from "@/lib/mockData";

export default function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div>
        <Link
          href="/customers"
          className="text-xs text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to customers
        </Link>
        <div className="card p-10 text-center text-gray-500">Customer not found.</div>
      </div>
    );
  }

  const custBookings = bookings.filter((b) => b.customerId === id);
  const custReviews = reviews.filter((r) => r.customerId === id);
  const custTickets = tickets.filter((t) => t.customerId === id);
  const completed = custBookings.filter((b) => b.status === "completed");
  const totalSpend = completed.reduce((s, b) => s + b.amount, 0);
  const avgRating =
    custReviews.length > 0
      ? (custReviews.reduce((s, r) => s + r.rating, 0) / custReviews.length).toFixed(1)
      : "—";

  return (
    <div>
      <Link
        href="/customers"
        className="text-xs text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 mb-3"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to customers
      </Link>

      <div className="flex items-end justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
            {customer.name}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Customer ID · {customer.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="card p-4 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 grid place-items-center text-white text-lg font-semibold shrink-0">
              {customer.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-gray-900 text-sm truncate">
                {customer.name}
              </div>
              <div className="mt-0.5">
                <StatusBadge status={customer.status} />
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
            <InfoRow icon={<Phone className="w-3.5 h-3.5" />} value={customer.phone} />
            <InfoRow icon={<Mail className="w-3.5 h-3.5" />} value={customer.email} />
            <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} value={customer.city} />
            <InfoRow icon={<Languages className="w-3.5 h-3.5" />} value={customer.language} />
            <InfoRow
              icon={<Calendar className="w-3.5 h-3.5" />}
              value={`Joined ${customer.joinedOn}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <MiniStat
            icon={<ShoppingBag className="w-4 h-4" />}
            label="Total Bookings"
            value={custBookings.length.toString()}
            sub={`${completed.length} completed`}
          />
          <MiniStat
            icon={<IndianRupee className="w-4 h-4" />}
            label="Lifetime Spend"
            value={`₹${totalSpend.toLocaleString("en-IN")}`}
            sub="From completed bookings"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <PillStat
          icon={<Star className="w-3.5 h-3.5" />}
          label="Avg rating"
          value={avgRating}
        />
        <PillStat
          icon={<LifeBuoy className="w-3.5 h-3.5" />}
          label="Tickets"
          value={custTickets.length.toString()}
        />
        <PillStat
          icon={<Star className="w-3.5 h-3.5" />}
          label="Reviews"
          value={custReviews.length.toString()}
        />
      </div>

      <div className="card overflow-hidden mb-4">
        <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Booking History</h2>
          <span className="text-[11px] text-gray-500">
            {custBookings.length} total
          </span>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50/60">
            <tr>
              <th className="table-th">ID</th>
              <th className="table-th">Service</th>
              <th className="table-th">Scheduled</th>
              <th className="table-th">Amount</th>
              <th className="table-th">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {custBookings.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50/60">
                <td className="table-td font-medium text-gray-900">{b.id}</td>
                <td className="table-td">{b.categoryName}</td>
                <td className="table-td text-gray-600">{b.scheduledFor}</td>
                <td className="table-td font-medium text-gray-900">
                  ₹{b.amount.toLocaleString("en-IN")}
                </td>
                <td className="table-td">
                  <StatusBadge status={b.status} />
                </td>
              </tr>
            ))}
            {custBookings.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Reviews Submitted</h2>
            <span className="text-[11px] text-gray-500">{custReviews.length}</span>
          </div>
          <div className="space-y-2">
            {custReviews.length === 0 && (
              <p className="text-xs text-gray-500">No reviews submitted.</p>
            )}
            {custReviews.map((r) => (
              <div
                key={r.id}
                className="border border-gray-100 rounded-xl p-3 hover:border-gray-200 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="text-[13px] font-medium text-gray-900 truncate">
                    {r.vendorName} · {r.categoryName}
                  </div>
                  <div className="text-[11px] tracking-tight shrink-0">
                    <span className="text-yellow-500">{"★".repeat(r.rating)}</span>
                    <span className="text-gray-300">{"★".repeat(5 - r.rating)}</span>
                  </div>
                </div>
                <p className="text-[12px] text-gray-600 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Support Tickets</h2>
            <span className="text-[11px] text-gray-500">{custTickets.length}</span>
          </div>
          <div className="space-y-2">
            {custTickets.length === 0 && (
              <p className="text-xs text-gray-500">No support tickets raised.</p>
            )}
            {custTickets.map((t) => (
              <div
                key={t.id}
                className="border border-gray-100 rounded-xl p-3 hover:border-gray-200 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="text-[13px] font-medium text-gray-900 truncate">
                    {t.subject}
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <p className="text-[11px] text-gray-500">
                  {t.category} · raised {t.createdOn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-2 text-gray-700 min-w-0">
      <span className="text-gray-400 shrink-0">{icon}</span>
      <span className="truncate">{value}</span>
    </div>
  );
}

function MiniStat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-brand-50 text-brand-600">{icon}</div>
        <div className="text-[10px] font-medium uppercase tracking-wide text-gray-500">
          {label}
        </div>
      </div>
      <div className="text-xl lg:text-2xl font-bold tracking-tight text-gray-900 mt-2">
        {value}
      </div>
      <div className="text-[11px] text-gray-500 mt-0.5">{sub}</div>
    </div>
  );
}

function PillStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="card px-3 py-2.5 flex items-center gap-2.5">
      <div className="p-1.5 rounded-lg bg-brand-50 text-brand-600">{icon}</div>
      <div className="min-w-0">
        <div className="text-[10px] font-medium uppercase tracking-wide text-gray-500 leading-none">
          {label}
        </div>
        <div className="text-sm font-bold text-gray-900 mt-1 leading-none">{value}</div>
      </div>
    </div>
  );
}
