"use client";

import { useState } from "react";
import { clsx } from "clsx";
import {
  currentUser,
  profileFields,
  visibilityOptions,
  type Visibility,
} from "@/lib/data/portal";

export function ProfileTab() {
  const [editing, setEditing] = useState(false);
  const [visibility, setVisibility] = useState<Visibility>("Members Only");

  return (
    <div className="flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-[80px] w-[80px] flex-none items-center justify-center rounded-full bg-navy text-2xl font-extrabold tracking-[0.04em] text-gold">
            {currentUser.initials}
          </div>
          <div>
            <h1 className="m-0 text-[24px] font-extrabold tracking-[-0.02em] text-navy">
              {currentUser.fullName}
            </h1>
            <p className="mt-1.5 text-[14px] text-muted">
              Batch {currentUser.batch} · {currentUser.house} House · ID{" "}
              {currentUser.memberId}
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          {editing ? (
            <>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-[10px] border-[1.5px] border-line px-5 py-[10px] text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-[10px] bg-gold px-5 py-[10px] text-sm font-bold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] transition-transform hover:scale-[1.03]"
              >
                Save Changes
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-[10px] bg-navy px-5 py-[10px] text-sm font-bold text-white transition-transform hover:scale-[1.03]"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Field grid */}
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
          {profileFields.map((f) => (
            <div
              key={f.label}
              className={clsx(f.wide && "sm:col-span-2")}
            >
              <div className="mb-1.5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-2">
                {f.label}
                {f.readonly ? (
                  <span className="rounded bg-line-soft px-1.5 py-[1px] text-[9.5px] font-bold tracking-[0.06em] text-muted">
                    READ ONLY
                  </span>
                ) : null}
              </div>

              {editing && !f.readonly ? (
                f.textarea ? (
                  <textarea
                    defaultValue={f.value}
                    rows={3}
                    className="w-full resize-none rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14.5px] leading-[1.6] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
                  />
                ) : (
                  <input
                    type="text"
                    defaultValue={f.value}
                    className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14.5px] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
                  />
                )
              ) : (
                <div
                  className={clsx(
                    "text-[14.5px] leading-[1.55] text-ink",
                    f.readonly && "text-ink-2",
                  )}
                >
                  {f.value}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Visibility control */}
      <div className="rounded-2xl border border-line bg-white p-6">
        <h2 className="m-0 text-[16px] font-bold tracking-[-0.01em] text-ink">
          Profile Visibility
        </h2>
        <p className="mt-1.5 text-[13.5px] text-muted">
          Control who can find and view your profile in the directory.
        </p>
        <div className="mt-4 inline-flex flex-wrap rounded-[12px] border border-line bg-cloud p-1">
          {visibilityOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setVisibility(opt)}
              className={clsx(
                "rounded-[9px] px-4 py-2 text-[13.5px] font-semibold transition-all",
                visibility === opt
                  ? "bg-navy text-gold shadow-sm"
                  : "text-muted hover:text-navy",
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
