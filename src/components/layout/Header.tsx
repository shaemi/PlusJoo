"use client";

import { useState } from "react";
import Link from "next/link";

export type HeaderVariant = "home" | "checkout" | "mag" | "article";

interface HeaderProps {
  variant?: HeaderVariant;
}

export function Header({ variant = "home" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isHomeActive = variant === "home";
  const isMagActive = variant === "mag" || variant === "article";
  const showTopGradientBar = variant !== "home";

  const navItems = [
    { href: "/", label: "صفحه اصلی", active: isHomeActive },
    { href: "/#features", label: "امکانات پلاس", active: false },
    { href: "/#steps", label: "مراحل فعال‌سازی", active: false },
    { href: "/mag", label: "مجله", badge: "mag", active: isMagActive },
    { href: "/#faq", label: "سوالات متداول", active: false },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-[12px] bg-[#ffffffd9] border-b border-[#e2e8f0]">
      {showTopGradientBar ? (
        <div className="h-[4px] w-full bg-gradient-to-l from-[#4f46e5] to-[#06b6d4]" />
      ) : (
        <div className="h-[4px] w-full bg-transparent" />
      )}
      <div className="mx-auto flex h-[64px] w-full max-w-[1152px] items-center justify-between px-4 sm:px-8">
        {/* Right side in RTL: Brand + Desktop Nav */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-[10px] group"
            onClick={() => setMenuOpen(false)}
          >
            <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[12px] bg-[#4f46e5] shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-transform group-hover:scale-[1.03]">
              <img
                src="/icons/ac02c59acd97b653.svg"
                alt="لوگوی پلاس جو"
                width={20}
                height={20}
                className="block"
              />
            </span>
            <span className="flex items-center gap-[6px]">
              <span className="text-[18px] font-extrabold leading-[28px] text-[#0b1120] whitespace-nowrap">
                پلاس جو
              </span>
              <span
                dir="ltr"
                className="font-mono text-[12px] font-medium leading-[16px] text-[#475569] whitespace-nowrap"
              >
                PlusJoo
              </span>
            </span>
          </Link>

          <nav
            aria-label="منوی اصلی"
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-[6px] text-[14px] leading-[20px] whitespace-nowrap transition-colors ${
                  item.active
                    ? "font-semibold text-[#4f46e5]"
                    : "font-medium text-[#475569] hover:text-[#0b1120]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    dir="ltr"
                    className={`rounded-full border px-[9px] py-[2px] font-mono text-[11px] leading-[18px] ${
                      item.active
                        ? "border-[#4f46e533] bg-[#eef2ff] font-semibold text-[#3730a3]"
                        : "border-[#e2e8f0] bg-[#f1f5f9] font-medium text-[#475569]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Left side in RTL: Action buttons + Mobile Menu Toggle */}
        <div className="flex items-center gap-[10px]">
          {variant === "checkout" && (
            <Link
              href="/"
              className="hidden sm:inline-flex items-center justify-center gap-[6px] rounded-[12px] border border-[#e2e8f0] bg-[#f1f5f9] px-[16px] py-[8px] text-[14px] font-semibold leading-[20px] text-[#0b1120] whitespace-nowrap transition-colors hover:bg-[#e2e8f0]"
            >
              <img
                src="/icons/69140f5b16be71a5.svg"
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
              <span>بازگشت به صفحه اصلی</span>
            </Link>
          )}

          {variant === "article" && (
            <>
              <Link
                href="/mag"
                className="hidden sm:inline-flex items-center justify-center gap-[6px] rounded-[12px] border border-[#e2e8f0] bg-[#f1f5f9] px-[15px] py-[8px] text-[14px] font-semibold leading-[20px] text-[#0b1120] whitespace-nowrap transition-colors hover:bg-[#e2e8f0]"
              >
                <img
                  src="/icons/69140f5b16be71a5.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="block shrink-0"
                />
                <span>بازگشت به مجله</span>
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0b1120] px-[16px] py-[8px] text-[14px] font-semibold leading-[20px] text-white whitespace-nowrap transition-colors hover:bg-[#1e293b]"
              >
                خرید اشتراک
              </Link>
            </>
          )}

          {(variant === "home" || variant === "mag") && (
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#0b1120] px-[16px] py-[8px] text-[14px] font-semibold leading-[20px] text-white whitespace-nowrap transition-colors hover:bg-[#1e293b]"
            >
              خرید اشتراک
            </Link>
          )}

          <button
            type="button"
            aria-label="باز و بسته کردن منو"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden size-[36px] items-center justify-center rounded-[10px] border border-[#e2e8f0] bg-white text-[#0b1120]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="md:hidden border-t border-[#e2e8f0] bg-white/95 backdrop-blur-md px-4 py-4"
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-[10px] px-3 py-2 text-[14px] ${
                  item.active
                    ? "bg-[#eef2ff] font-semibold text-[#4f46e5]"
                    : "font-medium text-[#475569] hover:bg-[#f8fafc]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    dir="ltr"
                    className="rounded-full border border-[#e2e8f0] bg-[#f1f5f9] px-2 py-0.5 font-mono text-[11px] text-[#475569]"
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
            {variant === "checkout" && (
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#e2e8f0] bg-[#f1f5f9] px-3 py-2 text-[14px] font-semibold text-[#0b1120]"
              >
                بازگشت به صفحه اصلی
              </Link>
            )}
            {variant === "article" && (
              <Link
                href="/mag"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#e2e8f0] bg-[#f1f5f9] px-3 py-2 text-[14px] font-semibold text-[#0b1120]"
              >
                بازگشت به مجله
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
