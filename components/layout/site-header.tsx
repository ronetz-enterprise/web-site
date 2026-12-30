"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ObjectArt } from "@/components/ui/illustration";
import { Logo } from "@/components/ui/logo";
import { links, navigation, type MenuLink } from "@/content/site";
import { cn } from "@/lib/cn";

const entry =
  "inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-medium whitespace-nowrap hover:bg-tint";

/**
 * Barre blanche, visible pendant le défilement.
 * Ordinateur : sous-menus au clic. Téléphone : un seul panneau, ouvert par « Menu ».
 */
export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      header.current
        ?.querySelector<HTMLElement>("button[aria-expanded=true]")
        ?.focus();
      close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  return (
    <header
      ref={header}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) close();
      }}
      className="sticky top-0 z-30 border-b border-line bg-white"
    >
      <div className="px-gutter flex min-h-[60px] items-center gap-2 lg:min-h-16 lg:gap-7">
        <Link
          href="/"
          onClick={close}
          className="flex min-h-11 flex-1 items-center text-forest lg:flex-none"
        >
          <Logo label="ronetz, accueil" className="h-5" />
        </Link>

        <nav
          aria-label="Menu principal"
          className="hidden flex-1 gap-1 lg:flex"
        >
          {navigation.map((item) =>
            "href" in item ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={close}
                className={entry}
              >
                {item.label}
              </Link>
            ) : (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  onClick={() =>
                    setOpenMenu(openMenu === item.label ? null : item.label)
                  }
                  className={cn(entry, "group aria-expanded:bg-tint")}
                >
                  {item.label}
                  <Icon
                    name="chevron"
                    className="size-4 transition-transform group-aria-expanded:rotate-180"
                  />
                </button>
                {openMenu === item.label && (
                  <div className="absolute top-[calc(100%+12px)] left-0 w-[300px] rounded-xl border border-line bg-white p-2 shadow-float">
                    <MenuItems items={item.items} onNavigate={close} />
                  </div>
                )}
              </div>
            ),
          )}
        </nav>

        <Link href={links.login} className={cn(entry, "max-lg:hidden")}>
          Se connecter
        </Link>
        <ButtonLink
          href={links.register}
          className={cn(
            "max-[379px]:hidden lg:-ml-5",
            mobileOpen && "max-lg:hidden",
          )}
        >
          Créer mon compte
        </ButtonLink>
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="h-10 rounded-md border border-line-strong px-3 text-sm font-medium lg:hidden"
        >
          {mobileOpen ? "Fermer" : "Menu"}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu principal"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] divide-y divide-line overflow-auto border-y border-line bg-white px-2 py-2 shadow-float lg:hidden"
      >
        {navigation.map((item) =>
          "href" in item ? (
            <MobileLink key={item.label} href={item.href} onNavigate={close}>
              {item.label}
            </MobileLink>
          ) : (
            <div key={item.label} className="py-1.5">
              <MenuItems items={item.items} onNavigate={close} />
            </div>
          ),
        )}
        <MobileLink href={links.login} onNavigate={close}>
          Se connecter
        </MobileLink>
      </nav>
    </header>
  );
}

function MobileLink({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: () => void;
  children: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex min-h-12 items-center px-3 text-[15px] font-medium"
    >
      {children}
    </Link>
  );
}

function MenuItems({
  items,
  onNavigate,
}: {
  items: MenuLink[];
  onNavigate: () => void;
}) {
  return items.map((item) => (
    <Link
      key={item.label}
      href={item.href}
      onClick={onNavigate}
      className="flex items-center gap-3.5 rounded-lg px-2.5 py-2 text-[13px] text-muted hover:bg-tint"
    >
      <ObjectArt name={item.art} size={40} />
      <span>
        <span className="block text-sm font-medium text-ink">{item.label}</span>
        {item.detail}
      </span>
    </Link>
  ));
}
