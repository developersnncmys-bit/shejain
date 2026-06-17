"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Check, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@shejain.com");
  const [password, setPassword] = useState("admin123");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (email === "admin@shejain.com" && password === "admin123") {
        localStorage.setItem("shejain_admin_auth", "1");
        localStorage.setItem(
          "shejain_admin_user",
          JSON.stringify({ name: "Admin", email })
        );
        router.replace("/dashboard");
      } else {
        setError("Invalid credentials. Use admin@shejain.com / admin123");
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen grid place-items-center p-4 bg-[#f6f7fb]">
      <div className="relative w-full max-w-[1100px] bg-white rounded-3xl shadow-[0_30px_80px_-20px_rgba(15,23,42,0.15)] overflow-hidden grid md:grid-cols-[1.05fr_1fr] min-h-[640px]">
        <BrandPanel />
        <FormPanel
          email={email}
          password={password}
          remember={remember}
          error={error}
          loading={loading}
          onEmail={setEmail}
          onPassword={setPassword}
          onRemember={setRemember}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

function BrandPanel() {
  return (
    <div
      className="relative p-10 lg:p-14 text-white flex flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 100% at 0% 0%, #4d6aff 0%, #2543d9 45%, #162885 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div
        className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-brand-300/30 blur-3xl"
        aria-hidden
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 grid place-items-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <div className="leading-tight">
            <div className="text-base font-semibold">SheJain</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">
              Admin
            </div>
          </div>
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] text-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          All systems operational
        </div>
      </div>

      <div className="relative flex-1 grid place-items-center my-10">
        <DashboardPreview />
      </div>

      <div className="relative">
        <h2 className="text-[28px] lg:text-[32px] font-semibold tracking-tight leading-[1.15] max-w-md">
          The control room for your service marketplace.
        </h2>
        <p className="text-sm text-white/70 mt-3 max-w-sm leading-relaxed">
          Customers, bookings, categories and conversations — managed
          from one calm, considered dashboard.
        </p>

        <div className="mt-7 pt-6 border-t border-white/10 flex items-center gap-5 text-xs text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            256-bit secure
          </span>
          <span className="w-px h-3 bg-white/15" />
          <span>© {new Date().getFullYear()} SheJain</span>
        </div>
      </div>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="relative w-full max-w-[360px]">
      <div className="absolute -top-6 -left-6 right-10 h-14 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm" aria-hidden />
      <div className="absolute -bottom-5 -right-6 w-32 h-24 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm" aria-hidden />

      <div className="relative rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-md p-5 shadow-2xl shadow-brand-950/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-white/50 font-medium">
              Overview
            </div>
            <div className="text-base font-semibold mt-0.5">Today</div>
          </div>
          <div className="text-[11px] text-white/60 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/10 border border-white/15">
            Live
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 ml-0.5" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <Mini label="Customers" value="1,248" delta="+12.4%" />
          <Mini label="Revenue" value="₹4.1L" delta="+8.2%" />
        </div>

        <div className="mt-4 rounded-xl bg-white/[0.06] border border-white/10 p-3">
          <div className="flex items-center justify-between mb-2.5">
            <div className="text-[11px] text-white/60">Bookings · 7d</div>
            <div className="text-[11px] text-white/80 font-medium">42 today</div>
          </div>
          <div className="flex items-end gap-1.5 h-12">
            {[35, 50, 42, 65, 78, 90, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-md bg-white/70"
                style={{ height: `${h}%`, opacity: 0.5 + (i / 14) }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-300 to-pink-500 grid place-items-center text-[10px] font-bold text-white">
              P
            </div>
            <div>
              <div className="text-white/90 font-medium">Priya · Salon at Home</div>
              <div className="text-white/50">Booked 2 min ago</div>
            </div>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
        </div>
      </div>
    </div>
  );
}

function Mini({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
        {label}
      </div>
      <div className="text-lg font-semibold mt-1 leading-none">{value}</div>
      <div className="text-[10px] text-emerald-300 mt-1.5 inline-flex items-center gap-0.5">
        ▲ {delta}
      </div>
    </div>
  );
}

function FormPanel({
  email,
  password,
  remember,
  error,
  loading,
  onEmail,
  onPassword,
  onRemember,
  onSubmit,
}: {
  email: string;
  password: string;
  remember: boolean;
  error: string;
  loading: boolean;
  onEmail: (v: string) => void;
  onPassword: (v: string) => void;
  onRemember: (v: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="p-10 lg:p-14 flex flex-col justify-center bg-white">
      <div className="max-w-sm w-full mx-auto">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-[11px] font-medium mb-5 border border-brand-100">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
          Restricted access
        </div>
        <h1 className="text-[32px] font-semibold text-gray-900 tracking-tight leading-tight">
          Welcome back
        </h1>
        <p className="text-sm text-gray-500 mt-2 mb-10">
          Sign in to continue to your SheJain admin dashboard.
        </p>

        <form onSubmit={onSubmit} className="space-y-5">
          <Field
            id="email"
            label="Email address"
            type="email"
            icon={<Mail className="w-4 h-4" />}
            placeholder="you@shejain.com"
            value={email}
            onChange={onEmail}
            autoComplete="email"
          />
          <Field
            id="password"
            label="Password"
            type="password"
            icon={<Lock className="w-4 h-4" />}
            placeholder="Enter your password"
            value={password}
            onChange={onPassword}
            autoComplete="current-password"
          />

          {error && (
            <div className="text-xs text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5 flex items-start gap-2">
              <span className="mt-0.5">⚠</span>
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
              <span className="relative">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => onRemember(e.target.checked)}
                  className="peer sr-only"
                />
                <span className="w-4 h-4 rounded border border-gray-300 grid place-items-center peer-checked:bg-brand-600 peer-checked:border-brand-600 transition">
                  {remember && (
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  )}
                </span>
              </span>
              Keep me signed in
            </label>
            <span className="text-xs text-gray-400">v0.1 · Prototype</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-gray-900 hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 rounded-xl transition shadow-lg shadow-gray-900/10"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="text-[11px] text-gray-400 text-center mt-8">
          By signing in you agree to SheJain&apos;s terms of service and
          privacy policy.
        </p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  type,
  icon,
  placeholder,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-medium text-gray-700 mb-1.5 block"
      >
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10 transition"
        />
      </div>
    </div>
  );
}
