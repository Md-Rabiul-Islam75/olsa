"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { clsx } from "clsx";
import {
  notificationPrefs,
  visibilityRadios,
  type Visibility,
} from "@/lib/data/portal";

export function SettingsTab() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(notificationPrefs.map((p) => [p.key, p.default])),
  );
  const [visibility, setVisibility] = useState<Visibility>("Members Only");

  return (
    <div className="flex flex-col gap-7">
      <div>
        <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.02em] text-navy">
          Settings
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-muted">
          Manage your account, security, and notification preferences.
        </p>
      </div>

      <div className="flex max-w-[720px] flex-col gap-6">
        {/* Change password */}
        <Card title="Change Password">
          <div className="flex flex-col gap-4">
            <PasswordField label="Current Password" />
            <PasswordField label="New Password" />
            <PasswordField label="Confirm New Password" />
            <div>
              <button
                type="button"
                className="rounded-[10px] bg-navy px-5 py-[10px] text-sm font-bold text-white transition-transform hover:scale-[1.03]"
              >
                Update Password
              </button>
            </div>
          </div>
        </Card>

        {/* Notification preferences */}
        <Card
          title="Notification Preferences"
          sub="Choose what you'd like to be notified about by email."
        >
          <div className="flex flex-col divide-y divide-line-soft">
            {notificationPrefs.map((p) => (
              <div
                key={p.key}
                className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div>
                  <div className="text-[14.5px] font-semibold text-ink">
                    {p.label}
                  </div>
                  <div className="text-[13px] text-muted">{p.sub}</div>
                </div>
                <Toggle
                  on={toggles[p.key]}
                  onClick={() =>
                    setToggles((t) => ({ ...t, [p.key]: !t[p.key] }))
                  }
                  label={p.label}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Profile visibility radios */}
        <Card title="Profile Visibility">
          <div className="flex flex-col gap-2.5">
            {visibilityRadios.map((r) => {
              const active = visibility === r.value;
              return (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setVisibility(r.value)}
                  className={clsx(
                    "flex items-start gap-3 rounded-[12px] border px-4 py-3.5 text-left transition-all",
                    active
                      ? "border-gold bg-gold/[0.06]"
                      : "border-line bg-white hover:border-line",
                  )}
                >
                  <span
                    className={clsx(
                      "mt-[3px] flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full border-2 transition-colors",
                      active ? "border-gold" : "border-muted-2",
                    )}
                  >
                    {active ? (
                      <span className="h-[9px] w-[9px] rounded-full bg-gold" />
                    ) : null}
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-semibold text-ink">
                      {r.value}
                    </span>
                    <span className="block text-[13px] text-muted">{r.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Danger zone */}
        <div className="rounded-2xl border border-danger/25 bg-danger/[0.03] p-6">
          <h2 className="m-0 text-[16px] font-bold tracking-[-0.01em] text-danger">
            Danger Zone
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-2">
            Requesting account deactivation will remove your profile from the
            directory. An administrator will review your request before it is
            finalised.
          </p>
          <button
            type="button"
            className="mt-4 rounded-[10px] border-[1.5px] border-danger px-5 py-[10px] text-sm font-bold text-danger transition-colors hover:bg-danger hover:text-white"
          >
            Request Deactivation
          </button>
        </div>
      </div>
    </div>
  );
}

function Card({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <h2 className="m-0 text-[16px] font-bold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      {sub ? <p className="mt-1.5 text-[13.5px] text-muted">{sub}</p> : null}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function PasswordField({ label }: { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-2">
        {label}
      </span>
      <input
        type="password"
        placeholder="••••••••"
        className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14.5px] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
      />
    </label>
  );
}

function Toggle({
  on,
  onClick,
  label,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={clsx(
        "relative h-[26px] w-[46px] flex-none rounded-full transition-colors duration-200",
        on ? "bg-success" : "bg-line",
      )}
    >
      <span
        className={clsx(
          "absolute top-[3px] h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200",
          on ? "left-[23px]" : "left-[3px]",
        )}
      />
    </button>
  );
}
