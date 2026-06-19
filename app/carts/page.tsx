import styles from "../dashboard.module.css";

async function getCarts() {
  const res = await fetch("http://localhost:3000/api/v1/carts", {
    cache: "no-store",
  });

  return res.json();
}

const getBadgeClass = (status: string) => {
  const normalized = status.toLowerCase();
  if (normalized.includes("completed") || normalized.includes("active")) {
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

export default async function CartsPage() {
  const carts = await getCarts();

  return (
    <main className={styles.page}>
      <section className={styles.heroCard}>
        <div>
          <p className={styles.subtitle}>Módulo de Carritos</p>
          <h1 className={styles.pageTitle}>Carritos</h1>
          <p className={styles.lead}>Vista administrativa de los últimos carritos generados en el sistema.</p>
        </div>

        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Total de registros</span>
          <strong className={styles.summaryValue}>{carts.data.length}</strong>
        </div>
      </section>

      <section className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <h2 className={styles.sectionTitle}>Resumen de carritos</h2>
          <span className={styles.tableMeta}>{carts.data.length} carritos</span>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {carts.data.map((cart: any) => (
                <tr key={cart.id}>
                  <td>{cart.id}</td>
                  <td>{cart.customerId}</td>
                  <td>
                    <span className={`${styles.badge} ${getBadgeClass(cart.status)}`}>
                      {cart.status}
                    </span>
                  </td>
                  <td>${cart.grandTotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
