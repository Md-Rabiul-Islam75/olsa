"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/lib/site";
import { Logo } from "./Logo";

export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[1100] bg-navy-deep/50 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[1200] w-[min(86vw,340px)] overflow-y-auto bg-white p-5 shadow-2xl lg:hidden"
          >
            <div className="mb-5 flex items-center justify-between">
              <Logo size={45} />
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="text-2xl leading-none text-muted"
              >
                ×
              </button>
            </div>

            {navItems.map((item) => (
              <div key={item.label} className="border-b border-line-soft">
                {item.links ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSub(openSub === item.label ? null : item.label)
                      }
                      className="flex w-full items-center justify-between bg-transparent px-0.5 py-3.5 text-left text-[15.5px] font-semibold text-ink"
                    >
                      {item.label}
                      <span className="text-[11px] text-muted-2">
                        {openSub === item.label ? "▴" : "▾"}
                      </span>
                    </button>
                    <AnimatePresence>
                      {openSub === item.label ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-0.5 pb-2.5">
                            {item.links.map((lnk) => (
                              <Link
                                key={lnk.label}
                                href={lnk.href}
                                onClick={onClose}
                                className="block border-l-2 border-line py-2 pl-3 text-sm text-muted no-underline hover:border-gold hover:text-navy"
                              >
                                {lnk.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block px-0.5 py-3.5 text-[15.5px] font-semibold text-ink no-underline"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="mt-[22px] flex flex-col gap-2.5 pt-3">
              <Link
                href="/join"
                onClick={onClose}
                className="rounded-[9px] border-[1.5px] border-gold bg-navy py-3.5 text-center text-[15px] font-bold text-white no-underline"
              >
                Join OLsA
              </Link>
              <Link
                href="/login"
                onClick={onClose}
                className="rounded-[9px] border-[1.5px] border-line py-3.5 text-center text-[15px] font-semibold text-navy no-underline"
              >
                Login
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
