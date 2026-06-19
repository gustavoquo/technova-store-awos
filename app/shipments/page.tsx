import styles from "../dashboard.module.css";

async function getShipments() {
  const res = await fetch("http://localhost:3000/api/v1/shipments", {
    cache: "no-store",
  });

  return res.json();
}

const getBadgeClass = (status: string) => {
  const normalized = status.toLowerCase();
  if (normalized.includes("delivered") || normalized.includes("completed")) {
    return styles.badgeSuccess;
  }
  if (normalized.includes("pending") || normalized.includes("processing")) {
    return styles.badgeWarning;
  }
  if (normalized.includes("cancel") || normalized.includes("failed")) {
    return styles.badgeDanger;
  }
  return styles.badgeInfo;
};

export default async function ShipmentsPage() {
  const shipments = await getShipments();

  return (
    <main className={styles.page}>
      <section className={styles.heroCard}>
        <div>
          <p className={styles.subtitle}>Módulo de Envíos</p>
          <h1 className={styles.pageTitle}>Envíos</h1>
          <p className={styles.lead}>Panel administrativo con el flujo de envíos y su trazabilidad.</p>
        </div>

        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Total de registros</span>
          <strong className={styles.summaryValue}>{shipments.data.length}</strong>
        </div>
      </section>

      <section className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <h2 className={styles.sectionTitle}>Resumen de envíos</h2>
          <span className={styles.tableMeta}>{shipments.data.length} envíos</span>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Transportista</th>
                <th>Status</th>
                <th>Tracking</th>
              </tr>
            </thead>
            <tbody>
              {shipments.data.map((shipment: any) => (
                <tr key={shipment.id}>
                  <td>{shipment.id}</td>
                  <td>{shipment.carrier}</td>
                  <td>
                    <span className={`${styles.badge} ${getBadgeClass(shipment.status)}`}>
                      {shipment.status}
                    </span>
                  </td>
                  <td>{shipment.trackingNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
