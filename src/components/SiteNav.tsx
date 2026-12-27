"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
const links = [{href:"#about",label:"Company"},{href:"#services",label:"Services"},{href:"#parts",label:"Spare parts"},{href:"#why",label:"Why PHD"},{href:"#contact",label:"Contact"}];
export function SiteNav() {
 const [open,setOpen]=useState(false);
 const [hidden,setHidden]=useState(false);
 useEffect(() => {
  let previous = Math.max(0, window.scrollY);
  const onScroll = () => {
   const current = Math.max(0, window.scrollY);
   if (current < 80) {
    setHidden(false);
    previous = current;
    return;
   }
   if (Math.abs(current - previous) < 10) return;
   setHidden(current > previous);
   previous = current;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
 }, []);
 return <header className={`industrial-header${hidden && !open ? " nav-hidden" : ""}`} onFocusCapture={()=>setHidden(false)}><nav className="industrial-nav wrap" aria-label="Main navigation">
  <a href="#top" aria-label="PHD Automations home" className="brand"><Image src="/phd-automations-gear.png" alt="PHD Automations" width={2172} height={724} sizes="(max-width: 600px) 180px, 220px" preload/></a>
  <div className="desktop-links">{links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>
  <div className="nav-actions"><a className="nav-phone" href="tel:+919999502399"><Phone size={15}/><span>+91 99995 02399</span></a><a className="nav-login" href="/auth">Login <ArrowUpRight size={16}/></a></div>
  <button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X size={21}/>:<Menu size={21}/>}</button>
 </nav>{open&&<div className="mobile-links" id="mobile-navigation">{links.map(l=><a key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}<ArrowUpRight size={17}/></a>)}<a href="/auth">Login <ArrowUpRight size={17}/></a></div>}</header>;
}
