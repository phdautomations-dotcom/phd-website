"use client";

import { Phone, Mail, MessageCircle } from "lucide-react";

const RAIL_ITEMS = [
  { href: "tel:+919999502399", label: "Call", icon: Phone },
  { href: "https://wa.me/919999502399", label: "WhatsApp", icon: MessageCircle, external: true },
  { href: "mailto:contact@phdautomations.com", label: "Email", icon: Mail },
];

export function ContactRail() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col shadow-xl border border-border bg-background rounded-l-lg overflow-hidden">
      {RAIL_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          className="group flex items-center justify-end hover:bg-accent hover:text-accent-foreground transition-colors border-b border-border last:border-0 text-foreground"
        >
          <span className="max-w-0 overflow-hidden group-hover:max-w-[110px] transition-all duration-300 whitespace-nowrap text-xs font-semibold pl-0 group-hover:pl-3">
            {item.label}
          </span>
          <span className="flex items-center justify-center h-12 w-12 shrink-0">
            <item.icon className="h-4.5 w-4.5" />
          </span>
        </a>
      ))}
    </div>
  );
}
