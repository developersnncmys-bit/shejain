"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  dashboardMetrics,
  bookings,
  tickets,
  reviews,
  customers,
} from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";
import {
  Users,
  CalendarCheck,
  CheckCircle2,
  IndianRupee,
  ShoppingBag,
  MoreHorizontal,
  ArrowUpRight,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  Flag,
} from "lucide-react";

const dateLabel = (() => {
  const d = new Date();
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
})();

export default function DashboardPage() {
  const recentBookings = [...bookings]
    .sort((a, b) => b.bookingDate.localeCompare(a.bookingDate))
    .slice(0, 5);
  const openTickets = tickets.filter((t) =>
    ["open", "in_progress"].includes(t.status)
  );
  const flagged = reviews.filter((r) => r.status === "flagged");

  const peakDay = dashboardMetrics.bookingTrend.reduce((a, b) =>
    a.count > b.count ? a : b
  );

  // Bookings by city for the bubble card
  const cityBuckets = customers.reduce<Record<string, number>>((acc, c) => {
    acc[c.city] = (acc[c.city] ?? 0) + c.totalBookings;
    return acc;
  }, {});
  const topCities = Object.entries(cityBuckets)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4)
    .map(([name, count]) => ({ name, count }));

  return (
    <div>
      <PageHeader title="Dashboard" subtitle={dateLabel} />

      <div className="grid grid-cols-12 gap-4">
        {/* Stat cards 2x2 */}
        <div className="col-span-12 xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard
            featured
            icon={<IndianRupee className="w-4 h-4" />}
            label="Total Revenue"
            value={`₹${dashboardMetrics.totalRevenueThisMonth.toLocaleString("en-IN")}`}
            sub="Revenue vs last month"
            delta="+8.2%"
            deltaPositive
          />
          <StatCard
            icon={<ShoppingBag className="w-4 h-4" />}
            label="Total Bookings"
            value={bookings.length.toString()}
            sub="Bookings vs last month"
            delta="+12.4%"
            deltaPositive
          />
          <StatCard
            icon={<Users className="w-4 h-4" />}
            label="Customers"
            value={dashboardMetrics.totalCustomers.toString()}
            sub={`+${dashboardMetrics.newCustomersThisWeek} new this week`}
            delta="-2.05%"
            deltaPositive={false}
          />
          <StatCard
            icon={<CheckCircle2 className="w-4 h-4" />}
            label="Completed"
            value={dashboardMetrics.completedBookingsThisMonth.toString()}
            sub="Services delivered"
            delta="+12.1%"
            deltaPositive
          />
        </div>

        {/* Right: Donut */}
        <div className="col-span-12 xl:col-span-4 card-soft p-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-base font-bold text-gray-900">Service Mix</div>
              <div className="text-xs text-gray-500 mt-0.5">
                Top categories by bookings
              </div>
            </div>
            <button className="text-xs text-gray-500 inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-gray-50">
              Today <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <ServiceMix />
        </div>

        {/* Bookings trend (bar chart) */}
        <div className="col-span-12 xl:col-span-8 card-soft p-4">
          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="text-base font-bold text-gray-900">
                Customer Habits
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                Track your customer habits
              </div>
            </div>
            <button className="text-xs text-gray-500 inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-gray-50">
              This week <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-5 mt-4 mb-2">
            <Legend dot="bg-gray-300" label="Seen product" />
            <Legend dot="bg-brand-600" label="Bookings" />
          </div>
          <BookingsChart peakDay={peakDay.day} />
        </div>

        {/* Top Cities */}
        <div className="col-span-12 xl:col-span-4 card-soft p-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-base font-bold text-gray-900">Top Cities</div>
              <div className="text-xs text-gray-500 mt-0.5">
                Customers by location
              </div>
            </div>
            <button className="text-xs text-gray-500 inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-gray-50">
              Today <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <TopCities cities={topCities} />
        </div>

        {/* Recent bookings */}
        <div className="col-span-12 xl:col-span-8 card-soft overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-base font-bold text-gray-900">
                Recent Bookings
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                Across all customers
              </div>
            </div>
            <Link
              href="/bookings"
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/60">
                <th className="table-th">ID</th>
                <th className="table-th">Customer</th>
                <th className="table-th">Service</th>
                <th className="table-th">Amount</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentBookings.map((b) => (
                <tr key={b.id}>
                  <td className="table-td font-medium text-gray-900">{b.id}</td>
                  <td className="table-td">{b.customerName}</td>
                  <td className="table-td">{b.categoryName}</td>
                  <td className="table-td">₹{b.amount.toLocaleString("en-IN")}</td>
                  <td className="table-td">
                    <StatusBadge status={b.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Open tickets */}
        <div className="col-span-12 xl:col-span-4 card-soft overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-base font-bold text-gray-900">Open Tickets</div>
              <div className="text-xs text-gray-500 mt-0.5">Waiting for action</div>
            </div>
            <Link
              href="/support"
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <ul className="divide-y divide-gray-100">
            {openTickets.slice(0, 4).map((t) => (
              <li
                key={t.id}
                className="px-4 py-3 flex items-start justify-between gap-3 hover:bg-gray-50/60"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {t.subject}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {t.customerName}
                  </div>
                </div>
                <StatusBadge status={t.priority} />
              </li>
            ))}
            {openTickets.length === 0 && (
              <li className="px-6 py-8 text-sm text-gray-500 text-center">
                No open tickets
              </li>
            )}
          </ul>
        </div>
      </div>

      {flagged.length > 0 && (
        <div className="card-soft p-5 mt-5 border-2 border-yellow-200/60 bg-gradient-to-r from-yellow-50 to-amber-50">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-yellow-200/70 text-yellow-800 shrink-0">
              <Flag className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-900">
                {flagged.length} review{flagged.length > 1 ? "s" : ""} need moderation
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Customer reviews flagged for abuse, spam or vendor complaints.
              </p>
            </div>
            <Link href="/reviews" className="btn-secondary">
              Review now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function BookingsChart({ peakDay }: { peakDay: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const data = dashboardMetrics.bookingTrend;
  const peakCount = data.find((d) => d.day === peakDay)?.count ?? 1;
  const ghostMax = Math.max(...data.map((x) => x.count * 1.6));

  const focused = hovered ?? peakDay;
  const focusedItem = data.find((d) => d.day === focused);
  const focusedGhost = focusedItem ? Math.round(focusedItem.count * 1.6) : 0;

  return (
    <div
      className="flex items-end gap-5 h-52 pt-8 relative"
      onMouseLeave={() => setHovered(null)}
    >
      {data.map((d) => {
        const ghostHeight = Math.round(d.count * 1.6);
        const isFocused = d.day === focused;
        const isDimmed = hovered !== null && hovered !== d.day;
        return (
          <div
            key={d.day}
            className="flex-1 flex flex-col items-center gap-2 cursor-pointer group"
            onMouseEnter={() => setHovered(d.day)}
          >
            <div
              className="w-full relative flex items-end gap-1.5 justify-center"
              style={{ height: 170 }}
            >
              {/* highlight column behind hovered bar */}
              <div
                className={
                  isFocused
                    ? "absolute inset-x-1 inset-y-0 -bottom-2 rounded-2xl bg-brand-50/70 transition-opacity duration-150"
                    : "absolute inset-x-1 inset-y-0 -bottom-2 rounded-2xl bg-brand-50/70 opacity-0 transition-opacity duration-150"
                }
                aria-hidden
              />

              {/* tooltip */}
              {isFocused && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[11px] font-semibold rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <span className="opacity-70">{focusedGhost}</span>
                    <span className="opacity-80 font-normal">Seen</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                    <span className="font-bold">{d.count}</span>
                    <span className="opacity-80 font-normal">Bookings</span>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 rotate-45 bg-gray-900" />
                </div>
              )}

              <div
                className={
                  "w-3 rounded-full bg-gray-200 transition-all duration-200 " +
                  (isFocused ? "opacity-100" : isDimmed ? "opacity-40" : "opacity-70")
                }
                style={{ height: `${(ghostHeight / ghostMax) * 100}%`, minHeight: 14 }}
              />
              <div
                className={
                  "w-3 rounded-full transition-all duration-200 " +
                  (isFocused
                    ? "bg-brand-600 scale-y-[1.02] shadow-md shadow-brand-600/30"
                    : isDimmed
                    ? "bg-brand-300"
                    : "bg-brand-600")
                }
                style={{
                  height: `${(d.count / peakCount) * 95}%`,
                  minHeight: 14,
                  transformOrigin: "bottom",
                }}
              />
            </div>
            <div
              className={
                "text-xs font-medium transition-colors duration-150 " +
                (isFocused ? "text-gray-900" : "text-gray-500")
              }
            >
              {d.day}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StatCard({
  featured,
  icon,
  label,
  value,
  sub,
  delta,
  deltaPositive,
}: {
  featured?: boolean;
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  delta: string;
  deltaPositive: boolean;
}) {
  const baseCls = featured
    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
    : "bg-white text-gray-900";
  const iconCls = featured
    ? "bg-white/15 text-white"
    : "bg-brand-50 text-brand-600";
  const subCls = featured ? "text-white/70" : "text-gray-500";
  const labelCls = featured ? "text-white/80" : "text-gray-500";
  const deltaBg = deltaPositive
    ? featured
      ? "bg-white/15 text-white"
      : "bg-green-100 text-green-700"
    : featured
    ? "bg-white/15 text-white"
    : "bg-red-100 text-red-700";

  return (
    <div className={`relative p-4 rounded-2xl ${baseCls} min-h-[120px]`}>
      <div className="flex items-start justify-between">
        <div className={`p-2 rounded-lg ${iconCls}`}>{icon}</div>
        <span
          className={`badge text-[10px] font-semibold inline-flex items-center gap-0.5 ${deltaBg}`}
        >
          {deltaPositive ? (
            <ArrowUp className="w-2.5 h-2.5" />
          ) : (
            <ArrowDown className="w-2.5 h-2.5" />
          )}
          {delta}
        </span>
      </div>
      <div className={`text-[10px] font-medium uppercase tracking-wide mt-3 ${labelCls}`}>
        {label}
      </div>
      <div className="mt-0.5 flex items-baseline gap-2">
        <div className="text-xl lg:text-2xl font-bold tracking-tight">{value}</div>
      </div>
      <div className={`text-[11px] mt-0.5 ${subCls}`}>{sub}</div>
    </div>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${dot}`} />
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

const dotColors = ["#3b5bff", "#ef4444", "#a5b4fc", "#cbd5e1", "#fde68a"];

function ServiceMix() {
  const [hovered, setHovered] = useState<number | null>(null);
  const data = dashboardMetrics.topCategories
    .slice()
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 3);
  const total = data.reduce((s, d) => s + d.bookings, 0);

  const radii = [62, 50, 38];
  const widths = [10, 10, 10];

  const focus = hovered;
  const center = focus !== null ? data[focus] : null;

  return (
    <div>
      <div
        className="relative grid place-items-center"
        style={{ height: 180 }}
        onMouseLeave={() => setHovered(null)}
      >
        <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
          {data.map((d, i) => {
            const r = radii[i];
            const c = 2 * Math.PI * r;
            const portion = d.bookings / total;
            const dash = `${c * portion} ${c}`;
            const isFocused = focus === i;
            const isDimmed = focus !== null && focus !== i;
            return (
              <g
                key={d.name}
                onMouseEnter={() => setHovered(i)}
                style={{ cursor: "pointer" }}
              >
                <circle
                  cx="90"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke="#eef0f4"
                  strokeWidth={widths[i]}
                />
                <circle
                  cx="90"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke={dotColors[i]}
                  strokeWidth={isFocused ? widths[i] + 4 : widths[i]}
                  strokeDasharray={dash}
                  strokeLinecap="round"
                  opacity={isDimmed ? 0.3 : 1}
                  style={{ transition: "all 200ms ease" }}
                />
                {/* Invisible thick hit-area so the arc is easy to hover */}
                <circle
                  cx="90"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={20}
                  pointerEvents="stroke"
                />
              </g>
            );
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="text-center transition-all duration-200">
            {center ? (
              <>
                <div className="text-2xl font-bold text-gray-900">
                  {center.bookings.toLocaleString("en-IN")}
                </div>
                <div
                  className="text-[11px] font-medium max-w-[120px] truncate"
                  style={{ color: dotColors[focus!] }}
                  title={center.name}
                >
                  {center.name}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-green-700 bg-green-100 rounded-full px-2 py-0.5">
                  <ArrowUp className="w-2.5 h-2.5" />
                  {((center.bookings / total) * 100).toFixed(1)}%
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold text-gray-900">
                  {total.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-gray-500">Bookings</div>
                <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-green-700 bg-green-100 rounded-full px-2 py-0.5">
                  <ArrowUp className="w-2.5 h-2.5" />
                  +5.34%
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {data.map((c, i) => {
          const pct = ((c.bookings / total) * 100).toFixed(1);
          const isFocused = hovered === i;
          const isDimmed = hovered !== null && hovered !== i;
          return (
            <div
              key={c.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={
                "flex items-center gap-3 rounded-xl px-2 py-1.5 -mx-2 cursor-pointer transition-all duration-150 " +
                (isFocused
                  ? "bg-gray-50"
                  : isDimmed
                  ? "opacity-50"
                  : "")
              }
            >
              <div
                className="w-8 h-8 rounded-full grid place-items-center text-xs transition-transform duration-150"
                style={{
                  background: dotColors[i] + "20",
                  color: dotColors[i],
                  transform: isFocused ? "scale(1.1)" : "scale(1)",
                }}
              >
                ●
              </div>
              <div className="flex-1 text-sm font-medium text-gray-700 truncate">
                {c.name}
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {c.bookings}
              </div>
              <span className="badge bg-green-100 text-green-700">+{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TopCities({ cities }: { cities: { name: string; count: number }[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  if (cities.length === 0) return null;

  const max = Math.max(...cities.map((c) => c.count));
  const positions = [
    { left: "20%", top: "10%" },
    { left: "55%", top: "25%" },
    { left: "12%", top: "55%" },
    { left: "50%", top: "60%" },
  ];
  const tones = ["bg-brand-600", "bg-brand-500", "bg-brand-300", "bg-brand-200"];
  const textTones = ["text-white", "text-white", "text-brand-900", "text-brand-900"];

  return (
    <div>
      <div
        className="relative h-44"
        onMouseLeave={() => setHovered(null)}
      >
        {cities.map((c, i) => {
          const sizeMin = 56;
          const sizeMax = 96;
          const size = sizeMin + ((c.count / max) * (sizeMax - sizeMin));
          const isFocused = hovered === i;
          const isDimmed = hovered !== null && hovered !== i;
          return (
            <div
              key={c.name}
              onMouseEnter={() => setHovered(i)}
              className={
                `absolute rounded-full grid place-items-center cursor-pointer ${tones[i]} ${textTones[i]} ` +
                (isFocused
                  ? "shadow-xl shadow-brand-600/30 ring-4 ring-white z-10"
                  : isDimmed
                  ? "shadow-sm opacity-50"
                  : "shadow-md")
              }
              style={{
                width: size,
                height: size,
                left: positions[i].left,
                top: positions[i].top,
                transform: isFocused ? "scale(1.08)" : "scale(1)",
                transition: "transform 200ms ease, opacity 200ms ease, box-shadow 200ms ease",
              }}
            >
              <div className="text-center">
                <div className="text-xs font-bold">{c.count}</div>
                <div className="text-[9px] opacity-80 px-1 leading-tight">
                  {c.name}
                </div>
              </div>

              {isFocused && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 -bottom-12 bg-gray-900 text-white text-[11px] font-semibold rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg z-20 pointer-events-none"
                >
                  <div className="font-bold">{c.name}</div>
                  <div className="text-white/70 font-normal mt-0.5">
                    {c.count} bookings
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-2 h-2 rotate-45 bg-gray-900" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 space-y-2.5">
        {cities.map((c, i) => {
          const isFocused = hovered === i;
          const isDimmed = hovered !== null && hovered !== i;
          return (
            <div
              key={c.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={
                "flex items-center gap-3 rounded-xl px-2 py-1.5 -mx-2 cursor-pointer transition-all duration-150 " +
                (isFocused
                  ? "bg-gray-50"
                  : isDimmed
                  ? "opacity-50"
                  : "")
              }
            >
              <div
                className="w-8 h-8 rounded-full grid place-items-center text-base transition-transform duration-150"
                style={{
                  background: dotColors[i] + "20",
                  transform: isFocused ? "scale(1.1)" : "scale(1)",
                }}
              >
                📍
              </div>
              <div className="flex-1 text-sm font-medium text-gray-700 truncate">
                {c.name}
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {c.count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
