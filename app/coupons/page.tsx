import styles from "../dashboard.module.css";

async function getCoupons() {
  const res = await fetch("http://localhost:3000/api/v1/coupons", {
    cache: "no-store",
  });

  return res.json();
}

const getBadgeClass = (status: string) => {
  const normalized = status.toLowerCase();
  if (normalized.includes("applied") || normalized.includes("active")) {
    return styles.badgeSuccess;
  }
  if (normalized.includes("pending") || normalized.includes("waiting")) {
    return styles.badgeWarning;
  }
  if (normalized.includes("expired") || normalized.includes("invalid")) {
    return styles.badgeDanger;
  }
  return styles.badgeInfo;
};

export default async function CouponsPage() {
  const coupons = await getCoupons();

  return (
    <main className={styles.page}>
      <section className={styles.heroCard}>
        <div>
          <p className={styles.subtitle}>Módulo de Cupones</p>
          <h1 className={styles.pageTitle}>Cupones</h1>
          <p className={styles.lead}>Panel administrativo con los cupones disponibles y su estado de uso.</p>
        </div>

        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Total de registros</span>
          <strong className={styles.summaryValue}>{coupons.data.length}</strong>
        </div>
      </section>

      <section className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <h2 className={styles.sectionTitle}>Resumen de cupones</h2>
          <span className={styles.tableMeta}>{coupons.data.length} cupones</span>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {coupons.data.map((coupon: any) => (
                <tr key={coupon.id}>
                  <td>{coupon.code}</td>
                  <td>{coupon.discountType}</td>
                  <td>{coupon.discountValue}</td>
                  <td>
                    <span className={`${styles.badge} ${getBadgeClass(coupon.status)}`}>
                      {coupon.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
