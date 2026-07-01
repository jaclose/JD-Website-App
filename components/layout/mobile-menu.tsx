"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { mainNav, utilityNav } from "@/data/navigation";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { LinkButton } from "@/components/common/link-button";

// Slide-down mobile navigation overlay with primary and secondary routes.
/** Renders the mobile navigation menu. */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={cn(
        "fixed inset-x-4 top-24 z-[110] transition duration-300 lg:hidden",
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0",
      )}
    >
      <div className="glass-surface-luxe rounded-[30px] p-5 shadow-floating">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-border-soft/70 pb-4">
          <BrandLockup compact />
          <button
            type="button"
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-soft/80 bg-bg-panel/56 text-text-body"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-5">
          <div>
            <p className="eyebrow">Primary routes</p>
            <nav className="mt-3 grid gap-2">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-transparent px-4 py-3 text-sm tracking-[0.08em] text-text-body transition hover:border-border-mid hover:bg-bg-panel/46 hover:text-text-strong"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="eyebrow">Secondary routes</p>
            <nav className="mt-3 grid gap-2">
              {utilityNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-transparent px-4 py-3 text-sm tracking-[0.08em] text-text-body transition hover:border-border-mid hover:bg-bg-panel/46 hover:text-text-strong"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="mt-5">
          <LinkButton href="/begin" className="w-full" trailingIcon>
            Enter the Archive
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
