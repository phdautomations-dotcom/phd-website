"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone, MessageCircle, Mail } from "lucide-react";

const NAV_LINKS = [
  { href: "#services", label: "Services", hasMenu: true },
  { href: "#parts", label: "Spare Parts", hasMenu: true },
  { href: "#about", label: "About", hasMenu: false },
  { href: "#why", label: "Why Us", hasMenu: false },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background border-b border-border">
      <div className="hidden md:flex items-center justify-end gap-5 border-b border-border px-6 py-1.5 text-xs text-muted-foreground">
        <a href="tel:+919999502399" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Phone className="h-3 w-3" /> +91 99995 02399
        </a>
        <a href="https://wa.me/919999502399" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <MessageCircle className="h-3 w-3" /> WhatsApp
        </a>
        <a href="mailto:contact@phdautomations.in" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Mail className="h-3 w-3" /> contact@phdautomations.in
        </a>
      </div>

      <nav className="mx-auto max-w-6xl px-6 flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <Image src="/logo.png" alt="PHD Automations" width={140} height={40} className="h-9 md:h-10 w-auto object-contain" priority />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-accent transition-colors">
              {link.label}
              {link.hasMenu && <ChevronDown className="h-3.5 w-3.5" />}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a href="#contact" className="rounded border border-accent text-accent px-5 py-2 text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors">
            Contact
          </a>
          <a href="/auth" className="rounded bg-accent text-accent-foreground px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity">
            Login
          </a>
          <a href="tel:+919999502399" aria-label="Call us" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-accent hover:text-accent transition-colors">
            <Phone className="h-4 w-4" />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="py-2.5 text-sm font-medium border-b border-border last:border-0">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-3 rounded border border-accent text-accent px-5 py-2.5 text-sm font-semibold text-center">
              Contact
            </a>
            <a href="/auth" onClick={() => setMenuOpen(false)} className="mt-2 rounded bg-accent text-accent-foreground px-5 py-2.5 text-sm font-semibold text-center">
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
