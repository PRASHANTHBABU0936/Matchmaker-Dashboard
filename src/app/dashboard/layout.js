import styles from './Dashboard.module.css';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.layoutContainer}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link href="/dashboard" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Heart size={20} color="#FFFFFF" fill="#FFFFFF" />
            </div>
            <span className={styles.logoText}>TDC Matchmaker</span>
          </Link>
          <div className={styles.userProfile}>
            <span>Matchmaker Admin</span>
            <Link href="/" className={styles.logoutBtn}>Logout</Link>
          </div>
        </div>
      </header>
      
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
