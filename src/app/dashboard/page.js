import styles from './Dashboard.module.css';
import Link from 'next/link';
import profiles from '@/data/profiles.json';

// Get the first 12 profiles to act as assigned customers
const customers = profiles.slice(0, 12).map((p, index) => {
  let status = 'Active';
  if (index % 3 === 0) status = 'New';
  if (index % 4 === 0) status = 'Review';
  return { ...p, status };
});

export default function DashboardPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Your Assigned Customers</h1>
        <p className={styles.pageSubtitle}>You have {customers.length} clients to review and match today.</p>
      </div>

      <div className={styles.grid}>
        {customers.map((customer) => (
          <Link href={`/dashboard/customer/${customer.id}`} key={customer.id}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h2 className={styles.customerName}>{customer.firstName} {customer.lastName}</h2>
                  <p className={styles.customerMeta}>{customer.gender}, {customer.city}</p>
                </div>
                <span className={`${styles.tag} ${styles[customer.status] || ''}`}>
                  {customer.status}
                </span>
              </div>
              
              <div className={styles.cardDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Age</span>
                  <span className={styles.detailValue}>
                    {new Date().getFullYear() - new Date(customer.dateOfBirth).getFullYear()}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Marital Status</span>
                  <span className={styles.detailValue}>{customer.maritalStatus}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Profession</span>
                  <span className={styles.detailValue} title={customer.designation}>
                    {customer.designation.length > 15 ? customer.designation.substring(0, 15) + '...' : customer.designation}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Income</span>
                  <span className={styles.detailValue}>{customer.income}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
