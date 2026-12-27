import styles from "./WhyUs.module.css";

const reasons = [
  {
    title: "Mechanical & electrical",
    text: "Spindles, motion systems or machine controls. Discuss the fault with a team that works across CNC, VMC and HMC machines.",
  },
  {
    title: "Parts + service",
    text: "Share your machine model and component details. We bring spare-part sourcing and repair support into the same conversation.",
  },
  {
    title: "Ongoing maintenance",
    text: "Plan preventive service visits and AMC requirements around your machines and production schedule.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className={styles.section} aria-labelledby="why-title">
      <div className="wrap">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="why-title">Why PHD.</h2>
            <p>Machine repairs, maintenance and spare parts through one point of contact.</p>
            <a href="#contact" className={styles.contact}>Discuss a service requirement</a>
          </div>

          <div className={styles.reasons}>
            {reasons.map(({ title, text }) => (
              <article className={styles.reason} key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.coverage}>
          <p className={styles.coverageLabel}>Where we work</p>
          <div className={styles.coverageDetails}>
            <h3>Delhi NCR and across India</h3>
            <p>Delhi, Noida, Faridabad, Palwal, Gurugram, Manesar and beyond.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
