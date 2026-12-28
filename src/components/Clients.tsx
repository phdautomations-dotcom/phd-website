import styles from "./Clients.module.css";

const clients = [
  { name: "Sietz Auto", file: "sietz-auto", width: 108 },
  { name: "Excel", file: "excel", width: 120 },
  { name: "Expo Graphite & Composites", file: "expo", width: 154 },
  { name: "KDI", file: "kdi", width: 172 },
  { name: "Mahadev Steel India", file: "mahadev-steel-india", width: 204 },
  { name: "Plasto-Fab", file: "plasto-fab", width: 184 },
];

export function Clients() {
  return (
    <section className={styles.strip} aria-labelledby="clients-heading">
      <h2 id="clients-heading" className={styles.heading}>Trusted by</h2>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul className={styles.group} key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {clients.map((client) => (
                <li className={styles.item} key={client.file}>
                  <span
                    className={`${styles.logo} ${client.file === "expo" ? styles.expo : ""}`}
                    role="img"
                    aria-label={client.name}
                    style={{
                      width: client.width,
                      maskImage: `url(/clients/${client.file}.png)`,
                      WebkitMaskImage: `url(/clients/${client.file}.png)`,
                    }}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
