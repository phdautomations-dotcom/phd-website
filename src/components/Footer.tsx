import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-secondary/60 text-muted-foreground border-t border-border">
      <div className="wrap py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src="/phd-automations-gear.png" alt="PHD Automations" width={2172} height={724} sizes="(max-width: 600px) 240px, 270px" className="footer-brand" />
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
            <li><a href="mailto:contact@phdautomations.com">contact@phdautomations.com</a></li>
            <li><address className="not-italic">Plot No. 129, Nahar Singh Calony, Sector 3</address></li>
            <li>Delhi NCR &amp; all of India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="wrap py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <p>© 2027 PHD Automations. All rights reserved.</p>
          <p>Powered by <span className="font-medium text-white">Saffyre Intelligence Labs</span></p>
        </div>
      </div>
    </footer>
  );
}
