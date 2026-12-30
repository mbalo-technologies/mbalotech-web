"use client";

import { domMax, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/config/site";
import { cn } from "@/lib/utils/cn";

export function isCurrent(pathname: string, href: string): boolean {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <ul className="flex h-full items-stretch gap-1">
          {navigation.map(({ label, href }) => {
            const active = isCurrent(pathname, href);
            return (
              <li key={href} className="relative flex">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "hover:text-foreground flex items-center px-3 text-[0.9375rem] transition-colors",
                    active ? "text-foreground" : "text-muted",
                  )}
                >
                  {label}
                </Link>
                {active && (
                  <m.span
                    layoutId="nav-indicator"
                    transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                    className="bg-accent absolute inset-x-3 -bottom-px h-0.5"
                  />
                )}
              </li>
            );
          })}
        </ul>
      </MotionConfig>
    </LazyMotion>
  );
}
