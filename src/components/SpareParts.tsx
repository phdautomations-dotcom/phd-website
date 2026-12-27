import Image from "next/image";
import { ArrowUpRight, Cog, Cpu, Droplets, MessageCircle } from "lucide-react";

const groups = [
  {
    title: "Mechanical", icon: Cog, description: "Precision in every movement.",
    parts: [
      { name: "Spindles & cartridges", detail: "Spindle assemblies & replacement cartridges" },
      { name: "Ball screws & LM guides", detail: "Linear motion & positioning components" },
      { name: "ATC & tool changers", detail: "Tool changing & handling components" },
    ],
  },
  {
    title: "Electrical & control", icon: Cpu, description: "Keep your machine connected.",
    parts: [
      { name: "Servo drives & motors", detail: "Servo drives, servo & spindle motors" },
      { name: "Encoders & sensors", detail: "Position feedback & machine sensing" },
      { name: "Control boards & PCBs", detail: "Machine control & electronic boards" },
    ],
  },
  {
    title: "Machine essentials", icon: Droplets, description: "The systems behind the cycle.",
    parts: [
      { name: "Hydraulic & pneumatic", detail: "Fluid power & air system components" },
      { name: "Coolant & lubrication", detail: "Cooling & lubrication system components" },
    ],
  },
];

const enquiryHref = (part: string) =>
  `https://wa.me/919999502399?text=${encodeURIComponent(`Hello PHD Automations, I need help sourcing ${part}.\nMachine brand / model: \nPart number: \nQuantity: `)}`;

export function SpareParts() {
  return (
    <section id="parts" className="parts-section section-space parts-catalog" aria-labelledby="parts-title">
      <div className="wrap">
        <div className="parts-catalog-header">
          <div>
            <p className="section-label">Spare parts</p>
            <h2 id="parts-title" className="display-title">The right part. Every time.</h2>
            <p className="parts-catalog-summary">Genuine and reconditioned components for CNC, VMC and HMC machines.</p>
          </div>
          <div className="parts-catalog-intro">
            <a href="#contact">Discuss your requirement <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="parts-catalog-body">
          <div className="parts-identify">
            <Image src="/photos/phd-spare-parts-store.webp" alt="Illustrative CNC spare parts store with organised shelves of spindle cartridges, servo motors and machine components" fill sizes="(max-width: 760px) 100vw, 25vw" />
            <div className="parts-identify-copy">
              <span className="parts-identify-label">Need help identifying a part?</span>
              <h3>A photo is a<br />good place to start.</h3>
              <p>Send the nameplate or part photo, machine model and quantity.</p>
              <a href={enquiryHref("a machine spare part")} target="_blank" rel="noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> Share on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="parts-families">
            {groups.map(({ title, icon: Icon, description, parts }) => (
              <div className="parts-family" key={title}>
                <div className="parts-family-heading">
                  <span className="parts-family-icon"><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
                <div className="parts-family-links">
                  {parts.map(({ name, detail }) => (
                    <a key={name} href={enquiryHref(name)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${name} on WhatsApp (opens in a new tab)`}>
                      <span><strong>{name}</strong><small>{detail}</small></span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="parts-catalog-footer">
          <p>Have a part number? <span>Share it with the machine brand and model for a closer match.</span></p>
          <span>Compatibility & availability confirmed on enquiry.</span>
        </div>
      </div>
    </section>
  );
}
