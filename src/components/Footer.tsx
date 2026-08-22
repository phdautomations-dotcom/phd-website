import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-secondary/60 text-muted-foreground border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src="/logo.png" alt="PHD Automations" width={150} height={44} className="h-11 w-auto object-contain" />
          <p className="mt-4 text-sm max-w-md">
            Repair, maintenance and OEM-grade spare parts for CNC, VMC and HMC machines across India.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold text-foreground">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#parts" className="hover:text-accent transition-colors">Spare Parts</a></li>
            <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold text-foreground">Reach us</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>+91 9999502399</li>
            <li>contact@phdautomations.in</li>
            <li>India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} PHD Automations. All rights reserved.</p>
          <p className="text-muted-foreground/70">
            Shopfloor photos: <a href="https://commons.wikimedia.org/wiki/File:TGFT25_Fadal_CNC_machines_-_Taylor_Guitar_Factory.jpg" target="_blank" rel="noreferrer" className="underline hover:text-accent">Marcin Wichary</a>, <a href="https://commons.wikimedia.org/wiki/File:CNC_Swiss_turn_001.jpg" target="_blank" rel="noreferrer" className="underline hover:text-accent">Three-quarter-ten</a> (CC BY / BY-SA)
          </p>
        </div>
      </div>
    </footer>
  );
}
