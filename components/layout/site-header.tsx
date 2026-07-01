"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { mainNav, utilityNav } from "@/data/navigation";
import { siteMeta } from "@/data/site";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { LinkButton } from "@/components/common/link-button";
import { MobileMenu } from "@/components/layout/mobile-menu";

// Persistent top navigation with desktop and mobile entry points.
/** Renders the primary site header and mobile menu trigger. */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[120] pt-3 transition duration-300 md:pt-4",
        )}
      >
        <div className="shell-wide">
          <div
            className={cn(
              "relative flex min-h-[80px] items-center justify-between gap-4 rounded-[30px] border px-4 py-3 transition duration-300 md:px-6",
              scrolled
                ? "border-border-mid/60 bg-bg-panel-strong/76 shadow-floating backdrop-blur-2xl"
                : "border-border-soft/50 bg-bg-0/28 backdrop-blur-xl",
            )}
          >
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-silver-blue/60 to-transparent" />

            <div className="flex min-w-0 items-center gap-3">
              <Link href="/" aria-label="Go to homepage" className="shrink-0">
                <BrandLockup compact />
              </Link>
              <div className="hidden xl:block">
                <p className="meta-text text-text-faint/80">Digital sanctuary</p>
                <p className="mt-1 text-xs text-text-muted">{siteMeta.credo}</p>
              </div>
            </div>

            <nav className="hidden items-center gap-1 rounded-full border border-border-soft/70 bg-bg-panel/56 p-1.5 shadow-panel lg:flex">
              {mainNav.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-[0.78rem] uppercase tracking-[0.18em] transition",
                      active
                        ? "bg-[linear-gradient(180deg,rgba(199,163,106,0.18),rgba(199,163,106,0.08))] text-text-strong shadow-[0_12px_24px_rgba(0,0,0,0.22)]"
                        : "text-text-muted hover:bg-bg-panel-strong/70 hover:text-text-strong",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-4 lg:flex">
              <div className="hidden items-center gap-4 xl:flex">
                {utilityNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "text-[0.74rem] uppercase tracking-[0.18em] text-text-faint transition hover:text-text-strong",
                      pathname === item.href && "text-text-body",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <LinkButton href="/begin" size="sm" trailingIcon>
                Enter the Archive
              </LinkButton>
            </div>

            <div className="flex items-center gap-3 lg:hidden">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-soft/80 bg-bg-panel/60 text-text-body shadow-panel"
                aria-label="Open menu"
                onClick={() => setOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
