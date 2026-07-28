import { useState } from 'react';
import { LayoutDashboard, Users, FileCheck, Settings, LogOut, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import styles from './AdminDashboardPage.module.css';

const NAV_ITEMS = [
  { icon: <LayoutDashboard size={18} />, label: 'Dashboard', active: true },
  { icon: <FileCheck size={18} />, label: 'Applications' },
  { icon: <Users size={18} />, label: 'Users' },
  { icon: <Settings size={18} />, label: 'Settings' },
  { icon: <LogOut size={18} />, label: 'Sign Out', danger: true },
];

const APPLICATIONS = [
  { id: 'APP-101', name: 'Istanbul Grill', location: 'London, UK', date: '2 hours ago', status: 'Pending', type: 'New Listing' },
  { id: 'APP-102', name: 'Lahore Karahi', location: 'London, UK', date: '5 hours ago', status: 'Pending', type: 'Certificate Renewal' },
  { id: 'APP-103', name: 'Spice Route', location: 'Manchester, UK', date: '1 day ago', status: 'Approved', type: 'New Listing' },
  { id: 'APP-104', name: 'Biryani House', location: 'Birmingham, UK', date: '2 days ago', status: 'Rejected', type: 'New Listing', note: 'Missing documentation' },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('Pending');

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.header}>
          <div className={styles.adminBadge}>Admin Panel</div>
          <div className={styles.adminName}>Super Admin</div>
        </div>
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item, i) => (
            <button key={i} className={`${styles.navItem} ${item.active ? styles.active : ''} ${item.danger ? styles.danger : ''}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className={styles.main}>
        <div className={styles.topBar}>
          <h2>Pending Applications</h2>
          <div className={styles.searchBox}>
            <Search size={16} />
            <input type="text" placeholder="Search applications..." />
          </div>
        </div>

        <div className={styles.tabs}>
          {['Pending', 'Approved', 'Rejected', 'All'].map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.card}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>App ID</th>
                  <th>Restaurant</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {APPLICATIONS.filter(a => activeTab === 'All' || a.status === activeTab).map(app => (
                  <tr key={app.id}>
                    <td><span className={styles.appId}>{app.id}</span></td>
                    <td><strong>{app.name}</strong></td>
                    <td className={styles.lightText}>{app.location}</td>
                    <td>{app.type}</td>
                    <td className={styles.lightText}>{app.date}</td>
                    <td>
                      <span className={`badge ${app.status === 'Pending' ? 'badge-gold' : app.status === 'Approved' ? 'badge-green' : 'badge-red'}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actionsRow}>
                        {app.status === 'Pending' && (
                          <>
                            <button className={styles.actionBtnApprove} title="Approve"><CheckCircle size={16} /></button>
                            <button className={styles.actionBtnReject} title="Reject"><XCircle size={16} /></button>
                          </>
                        )}
                        <button className="btn btn-outline btn-sm">Review</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
