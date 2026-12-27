"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus, X } from "lucide-react";


const cardDetails = {
  "overview": {
    "title": "Your machine, your issue",
    "items": [
      [
        "Machine details",
        "Make, model and control system."
      ],
      [
        "Fault details",
        "Symptoms, alarm codes and photos."
      ]
    ]
  },
  "spares": {
    "title": "Find the right component",
    "items": [
      [
        "Identify the part",
        "Part number or a clear nameplate photo."
      ],
      [
        "Check the match",
        "Machine model and part specifications."
      ]
    ]
  },
  "electrical": {
    "title": "Understand the fault",
    "items": [
      [
        "Alarms & drives",
        "Fault codes, servo and spindle issues."
      ],
      [
        "Panels & wiring",
        "Control boards, motors and connections."
      ]
    ]
  },
  "maintenance": {
    "title": "Plan the next service",
    "items": [
      [
        "Service priorities",
        "Recurring faults, wear and lubrication."
      ],
      [
        "Visit planning",
        "Machine list and a suitable downtime."
      ]
    ]
  },
  "mechanical": {
    "title": "Pinpoint the symptoms",
    "items": [
      [
        "Spindles & bearings",
        "Noise, vibration or excess heat."
      ],
      [
        "Motion & accuracy",
        "Backlash, alignment and ATC faults."
      ]
    ]
  },
  "installation": {
    "title": "Prepare for the first run",
    "items": [
      [
        "Site readiness",
        "Access, foundation, power and utilities."
      ],
      [
        "Commissioning",
        "Machine details and initial trial needs."
      ]
    ]
  }
};
type DetailKey = keyof typeof cardDetails;

function ServiceCard({ detail, className, children }: { detail: DetailKey; className: string; children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const content = cardDetails[detail];
  return (
    <article className={className} data-details-open={open}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => { if (!(event.target as HTMLElement).closest(".partner-details, .partner-details-toggle")) { setHovered(false); setPinned(false); } }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setPinned(false); setHovered(false); } }}
      onKeyDown={(event) => { if (event.key === "Escape") { setPinned(false); setHovered(false); } }}>
      {children}
      <div className="partner-details" id={`partner-details-${detail}`} inert={!open} aria-hidden={!open}>
        <h4>{content.title}</h4>
        <ul>{content.items.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
        <a className="partner-details-link" href="#contact">Discuss your requirement <ArrowUpRight size={17} /></a>
      </div>
      <button className="partner-details-toggle" type="button" aria-expanded={open}
        aria-controls={`partner-details-${detail}`}
        aria-label={`${open ? "Close" : "Show"} details: ${content.title}`}
        onClick={() => { if (open) { setHovered(false); setPinned(false); } else { setPinned(true); } }}>
        <span>{open ? "Close details" : "Explore details"}</span>{open ? <X size={16} /> : <Plus size={16} />}
      </button>
    </article>
  );
}

export function ServicePartner() {
  return (
    <section className="partner-section section-space" aria-labelledby="partner-heading">
      <div className="wrap">
        <header className="partner-heading">
          <p className="section-label">People who know your machines</p>
          <h2 id="partner-heading">A strong partner<br />at your side.</h2>
        </header>
        <div className="partner-layout">
          <div className="partner-column partner-overview-column">
          <ServiceCard detail="overview" className="partner-card partner-intro">
            <p>Behind every productive shopfloor is a machine that works. And a team that knows how to keep it that way.</p>
            <p>From electrical faults to mechanical wear, we bring hands-on repair, maintenance and the right spares together for your CNC, VMC and HMC machines.</p>
            <a className="text-action" href="#contact">Talk about your machine <ArrowUpRight size={18} /></a>
          </ServiceCard>
          <ServiceCard detail="spares" className="partner-card partner-spares partner-copy">
            <p className="partner-category">Spare parts</p>
            <h3>The right part.<br />Back to work.</h3>
            <p>Spindles, servo drives, motors, sensors and control boards. Share your machine model or part number to discuss a replacement.</p>
            <a href="#parts">Explore spare parts <ArrowUpRight size={19} /></a>
          </ServiceCard>
          </div>
          <div className="partner-column">
          <ServiceCard detail="electrical" className="partner-card partner-electrical partner-feature">
            <div className="partner-copy">
              <p className="partner-category">Electrical repairs</p>
              <h3>Find the fault.<br />Restore control.</h3>
              <p>Control panels, servo drives, motors, PCBs and wiring. Practical fault diagnosis and repair to get your machine responding as it should.</p>
              <a href="#contact">Discuss an electrical fault <ArrowUpRight size={19} /></a>
            </div>
            <div className="partner-photo">
              <Image src="/photos/phd-electrical-repair.webp" alt="Illustration of a service engineer diagnosing a CNC electrical cabinet" fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 32vw" />
              <span className="partner-photo-label">Care, down to the connections.</span>
            </div>
          </ServiceCard>
          <ServiceCard detail="maintenance" className="partner-card partner-maintenance partner-copy partner-compact">
            <p className="partner-category">Planned maintenance</p>
            <h3>Care before<br />a breakdown.</h3>
            <p>Scheduled service visits and AMC plans for your CNC, VMC and HMC machines.</p>
            <a href="#contact">Plan your maintenance <ArrowUpRight size={19} /></a>
          </ServiceCard>
          </div>
          <div className="partner-column">
          <ServiceCard detail="mechanical" className="partner-card partner-mechanical partner-feature">
            <div className="partner-photo">
              <Image src="/photos/phd-mechanical-repair.webp" alt="Illustration of a technician inspecting a spindle and bearing assembly" fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 32vw" />
              <span className="partner-photo-label">Precision, in every moving part.</span>
            </div>
            <div className="partner-copy">
              <p className="partner-category">Mechanical repairs</p>
              <h3>Smooth movement.<br />Precise machining.</h3>
              <p>Spindles, bearings, ball screws, guideways and tool changers. We address wear, alignment and mechanical faults with attention to every moving part.</p>
              <a href="#contact">Discuss a mechanical repair <ArrowUpRight size={19} /></a>
            </div>
          </ServiceCard>
          <ServiceCard detail="installation" className="partner-card partner-installation partner-copy partner-compact">
            <p className="partner-category">Installation &amp; commissioning</p>
            <h3>Ready for<br />the first run.</h3>
            <p>Machine installation and careful commissioning, with practical engineering support.</p>
            <a href="#contact">Discuss an installation <ArrowUpRight size={19} /></a>
          </ServiceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
