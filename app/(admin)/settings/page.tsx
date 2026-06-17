"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Bell, FileText, Smartphone, ShieldCheck } from "lucide-react";

const TABS = [
  { id: "general", label: "General", icon: ShieldCheck },
  { id: "notifications", label: "Notification Templates", icon: Bell },
  { id: "sms", label: "SMS Templates", icon: Smartphone },
  { id: "legal", label: "Terms & Privacy", icon: FileText },
];

export default function SettingsPage() {
  const [tab, setTab] = useState("general");

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure app behavior, templates and policy text customers see."
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-56 shrink-0">
          <nav className="card p-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={
                    tab === t.id
                      ? "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-brand-50 text-brand-700"
                      : "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
                  }
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1">
          {tab === "general" && <GeneralSettings />}
          {tab === "notifications" && <NotificationTemplates />}
          {tab === "sms" && <SmsTemplates />}
          {tab === "legal" && <LegalSettings />}
        </div>
      </div>
    </div>
  );
}

function GeneralSettings() {
  const [form, setForm] = useState({
    appName: "SheJain",
    supportEmail: "support@shejain.com",
    supportPhone: "+91 99005 66466",
    defaultCity: "Bengaluru",
    minBookingLeadHours: 2,
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Settings saved (mock).");
      }}
      className="card p-6 space-y-5"
    >
      <Field label="App Name">
        <input
          className="input"
          value={form.appName}
          onChange={(e) => setForm({ ...form, appName: e.target.value })}
        />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Support Email">
          <input
            type="email"
            className="input"
            value={form.supportEmail}
            onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
          />
        </Field>
        <Field label="Support Phone">
          <input
            className="input"
            value={form.supportPhone}
            onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
          />
        </Field>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Default City">
          <input
            className="input"
            value={form.defaultCity}
            onChange={(e) => setForm({ ...form, defaultCity: e.target.value })}
          />
        </Field>
        <Field label="Min Booking Lead Time (hours)">
          <input
            type="number"
            className="input"
            value={form.minBookingLeadHours}
            onChange={(e) =>
              setForm({ ...form, minBookingLeadHours: Number(e.target.value) })
            }
          />
        </Field>
      </div>
      <div className="flex justify-end">
        <button type="submit" className="btn-primary">
          Save Changes
        </button>
      </div>
    </form>
  );
}

function NotificationTemplates() {
  const [templates, setTemplates] = useState({
    booking_confirmed: "Hi {{name}}, your booking #{{id}} for {{service}} is confirmed for {{datetime}}.",
    booking_completed: "Hi {{name}}, your booking #{{id}} is marked complete. Rate your experience on the SheJain app.",
    booking_cancelled: "Hi {{name}}, your booking #{{id}} has been cancelled. Refund (if any) will be processed in 5-7 business days.",
  });
  return (
    <div className="card p-6 space-y-5">
      {(Object.keys(templates) as (keyof typeof templates)[]).map((k) => (
        <Field key={k} label={k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}>
          <textarea
            className="input min-h-[80px]"
            value={templates[k]}
            onChange={(e) => setTemplates({ ...templates, [k]: e.target.value })}
          />
          <p className="text-xs text-gray-500 mt-1">
            Variables: {"{{name}}"}, {"{{id}}"}, {"{{service}}"}, {"{{datetime}}"}
          </p>
        </Field>
      ))}
      <div className="flex justify-end">
        <button onClick={() => alert("Templates saved (mock).")} className="btn-primary">
          Save Templates
        </button>
      </div>
    </div>
  );
}

function SmsTemplates() {
  const [sms, setSms] = useState({
    otp: "Your SheJain OTP is {{otp}}. Valid for 5 minutes. Do not share.",
    welcome: "Welcome to SheJain, {{name}}! Discover trusted local services right at your door.",
  });
  return (
    <div className="card p-6 space-y-5">
      {(Object.keys(sms) as (keyof typeof sms)[]).map((k) => (
        <Field key={k} label={k.toUpperCase()}>
          <textarea
            className="input min-h-[80px]"
            value={sms[k]}
            onChange={(e) => setSms({ ...sms, [k]: e.target.value })}
            maxLength={160}
          />
          <p className="text-xs text-gray-500 mt-1">
            {sms[k].length}/160 characters
          </p>
        </Field>
      ))}
      <div className="flex justify-end">
        <button onClick={() => alert("SMS templates saved (mock).")} className="btn-primary">
          Save SMS Templates
        </button>
      </div>
    </div>
  );
}

function LegalSettings() {
  const [terms, setTerms] = useState(
    "By using SheJain you agree to our terms of service. Vendors are independent service providers and SheJain acts as a discovery platform."
  );
  const [privacy, setPrivacy] = useState(
    "We collect your phone, name and location to help you discover nearby vendors. Your personal data is never sold to third parties."
  );
  return (
    <div className="card p-6 space-y-5">
      <Field label="Terms of Service">
        <textarea
          className="input min-h-[160px]"
          value={terms}
          onChange={(e) => setTerms(e.target.value)}
        />
      </Field>
      <Field label="Privacy Policy">
        <textarea
          className="input min-h-[160px]"
          value={privacy}
          onChange={(e) => setPrivacy(e.target.value)}
        />
      </Field>
      <div className="flex justify-end">
        <button onClick={() => alert("Legal text saved (mock).")} className="btn-primary">
          Save Policy Text
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
