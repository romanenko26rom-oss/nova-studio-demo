import { Mark } from "@/components/navigation";
import styles from "./dashboard.module.css";

export function DashboardLoading() {
  return (
    <main id="main-content" className={styles.loading}>
      <div className={styles.loadingStatus} role="status">
        <span className={styles.loadingMark}>
          <Mark />
        </span>
        <span>Opening your dashboard</span>
      </div>
    </main>
  );
}
