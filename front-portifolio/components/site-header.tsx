"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { menuItems } from "@/lib/portfolio"

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3 md:px-10">
        <div className="flex items-center gap-4 md:gap-6">
          <Link href="/sobre" className="text-sm font-semibold tracking-tight">
            IMS
          </Link>

          <nav className="flex items-center gap-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href

              return (
                <Button
                  key={item.label}
                  asChild
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                >
                  <Link href={item.href} aria-current={isActive ? "page" : undefined}>
                    {item.label}
                  </Link>
                </Button>
              )
            })}
          </nav>
        </div>

        <ThemeToggle className="size-9" />
      </div>
    </header>
  )
}
