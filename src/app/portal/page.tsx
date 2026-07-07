"use client";

import { useState } from "react";
import type { ReactElement, SVGProps } from "react";
import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import {
  currentUser,
  marketingNav,
  type PortalTab,
} from "@/lib/data/portal";
import {
  IconDashboard,
  IconProfile,
  IconUsers,
  IconCalendar,
  IconActivity,
  IconCard,
  IconSettings,
  IconLogout,
  IconChevronDown,
} from "@/components/portal/icons";
import { DashboardTab } from "@/components/portal/DashboardTab";
import { ProfileTab } from "@/components/portal/ProfileTab";
import { BatchmatesTab } from "@/components/portal/BatchmatesTab";
import { EventsTab } from "@/components/portal/EventsTab";
import { ActivityTab } from "@/components/portal/ActivityTab";
import { CardTab } from "@/components/portal/CardTab";
import { SettingsTab } from "@/components/portal/SettingsTab";

type NavEntry = {
  key: PortalTab;
  label: string;
  Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
  badge?: string;
};

const navEntries: NavEntry[] = [
  { key: "dashboard", label: "Dashboard", Icon: IconDashboard },
  { key: "profile", label: "My Profile", Icon: IconProfile },
  { key: "batchmates", label: "Batchmate Finder", Icon: IconUsers, badge: "7,500+" },
  { key: "events", label: "My Events", Icon: IconCalendar },
  { key: "activity", label: "My Activity", Icon: IconActivity },
  { key: "card", label: "Membership Card", Icon: IconCard },
  { key: "settings", label: "Settings", Icon: IconSettings },
];

export default function PortalPage() {
  const [tab, setTab] = useState<PortalTab>("dashboard");
  const reduce = useReducedMotion();

  const renderTab = () => {
    switch (tab) {
      case "dashboard":
        return <DashboardTab onNavigate={setTab} />;
      case "profile":
        return <ProfileTab />;
      case "batchmates":
        return <BatchmatesTab />;
      case "events":
        return <EventsTab />;
      case "activity":
        return <ActivityTab />;
      case "card":
        return <CardTab />;
      case "settings":
        return <SettingsTab />;
    }
  };

  return (
    <div className="min-h-screen bg-cloud pt-16">
      <TopBar onNavigate={setTab} />

      {/* Mobile tab selector */}
      <div className="sticky top-[63px] z-30 border-b border-line bg-white/95 px-4 py-2.5 backdrop-blur lg:hidden">
        <label className="sr-only" htmlFor="portal-tab-select">
          Choose section
        </label>
        <select
          id="portal-tab-select"
          value={tab}
          onChange={(e) => setTab(e.target.value as PortalTab)}
          className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14px] font-semibold text-navy outline-none focus:border-gold"
        >
          {navEntries.map((n) => (
            <option key={n.key} value={n.key}>
              {n.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mx-auto flex w-full max-w-[1280px] gap-8 px-4 pb-16 pt-6 sm:px-6 lg:px-12 lg:pt-8">
        {/* Sidebar */}
        <aside className="hidden w-[248px] flex-none lg:block">
          <div className="sticky top-[84px] flex flex-col gap-4">
            {/* Profile mini-card */}
            <div className="rounded-2xl border border-line bg-white p-5 text-center">
              <div className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-navy text-[18px] font-extrabold tracking-[0.04em] text-gold">
                {currentUser.initials}
              </div>
              <div className="mt-3 text-[15.5px] font-bold text-ink">
                {currentUser.fullName}
              </div>
              <div className="mt-2 inline-block rounded-full bg-gold/15 px-2.5 py-1 text-[11.5px] font-bold text-gold-ink">
                Batch {currentUser.batch}
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[12.5px] font-semibold text-muted">
                <span className="inline-block h-[8px] w-[8px] rounded-full bg-success shadow-[0_0_0_3px_rgba(34,197,94,0.15)]" />
                Active Member
              </div>
            </div>

            {/* Nav menu */}
            <nav className="rounded-2xl border border-line bg-white p-2">
              {navEntries.map((n) => {
                const active = tab === n.key;
                return (
                  <button
                    key={n.key}
                    type="button"
                    onClick={() => setTab(n.key)}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "mb-0.5 flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[14px] font-semibold transition-all",
                      active
                        ? "bg-navy text-gold"
                        : "text-ink-2 hover:bg-cloud hover:text-navy",
                    )}
                  >
                    <n.Icon className={active ? "text-gold" : "text-muted"} />
                    <span className="flex-1">{n.label}</span>
                    {n.badge ? (
                      <span
                        className={clsx(
                          "rounded-full px-2 py-[2px] text-[10.5px] font-bold",
                          active
                            ? "bg-gold/20 text-gold"
                            : "bg-gold/15 text-gold-ink",
                        )}
                      >
                        {n.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}

              <div className="my-1.5 border-t border-line-soft" />

              <Link
                href="/login"
                className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] font-semibold text-danger no-underline transition-colors hover:bg-danger/[0.06]"
              >
                <IconLogout />
                <span>Logout</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderTab()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Footer />
    </div>
  );
}

/* ── Top bar ───────────────────────────────────────────────────────────── */

function TopBar({ onNavigate }: { onNavigate: (tab: PortalTab) => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-6 px-4 sm:px-6 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex flex-none items-center gap-2.5 no-underline">
          <Image
            src="/assets/images/logo.png"
            alt="OLsA"
            width={38}
            height={38}
            priority
            className="block rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.1)]"
          />
          <span className="hidden text-[18px] font-extrabold tracking-[-0.03em] text-navy sm:block">
            OL<span className="text-gold">s</span>A
          </span>
        </Link>

        {/* Marketing nav */}
        <nav className="hidden flex-1 items-center gap-1 md:flex">
          {marketingNav.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="rounded-[8px] px-3 py-2 text-[14px] font-semibold text-ink-2 no-underline transition-colors hover:bg-cloud hover:text-navy"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Avatar pill + dropdown */}
        <div className="group relative ml-auto md:ml-0">
          <button
            type="button"
            className="flex items-center gap-2.5 rounded-full border border-line bg-white py-1 pl-1 pr-3 transition-colors hover:border-gold"
          >
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-navy text-[12.5px] font-extrabold tracking-[0.03em] text-gold">
              {currentUser.initials}
            </span>
            <span className="hidden text-[14px] font-semibold text-ink sm:block">
              {currentUser.firstName}
            </span>
            <IconChevronDown className="text-muted-2" width={15} height={15} />
          </button>

          {/* Dropdown (hover / focus-within) */}
          <div className="invisible absolute right-0 top-[calc(100%+8px)] w-[248px] origin-top-right translate-y-1 rounded-2xl border border-line bg-white opacity-0 shadow-card-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <div className="border-b border-line-soft px-4 py-3.5">
              <div className="text-[14.5px] font-bold text-ink">
                {currentUser.fullName}
              </div>
              <div className="mt-0.5 text-[12.5px] text-muted">
                Batch {currentUser.batch} · ID {currentUser.memberId}
              </div>
            </div>
            <div className="p-1.5">
              <DropdownItem label="My Dashboard" onClick={() => onNavigate("dashboard")} />
              <DropdownItem label="My Profile" onClick={() => onNavigate("profile")} />
              <DropdownItem
                label="Batchmate Finder"
                onClick={() => onNavigate("batchmates")}
              />
              <DropdownItem label="Settings" onClick={() => onNavigate("settings")} />
            </div>
            <div className="border-t border-line-soft p-1.5">
              <Link
                href="/login"
                className="block rounded-[9px] px-3 py-2 text-[13.5px] font-semibold text-danger no-underline transition-colors hover:bg-danger/[0.06]"
              >
                Logout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function DropdownItem({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full rounded-[9px] px-3 py-2 text-left text-[13.5px] font-semibold text-ink-2 transition-colors hover:bg-cloud hover:text-navy"
    >
      {label}
    </button>
  );
}
