import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart2, Star, TrendingUp, Shield, Menu, Image, Edit, Bell, Settings, LogOut, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import restaurants from '../data/restaurants.json';
import styles from './OwnerDashboardPage.module.css';

const CHART_DATA = [
  { month: 'Jan', views: 1240 }, { month: 'Feb', views: 1890 }, { month: 'Mar', views: 2200 },
  { month: 'Apr', views: 1750 }, { month: 'May', views: 2900 }, { month: 'Jun', views: 3400 },
];
const REVIEWS_CHART = [
  { month: 'Jan', reviews: 12 }, { month: 'Feb', reviews: 18 }, { month: 'Mar', reviews: 24 },
  { month: 'Apr', reviews: 16 }, { month: 'May', reviews: 28 }, { month: 'Jun', reviews: 32 },
];
const OWNER_NAV = [
  { icon: <BarChart2 size={18} />, label: 'Dashboard', active: true },
  { icon: <Menu size={18} />, label: 'My Restaurants' },
  { icon: <Star size={18} />, label: 'Reviews' },
  { icon: <Shield size={18} />, label: 'Verification Status' },
  { icon: <Menu size={18} />, label: 'Menu Management' },
  { icon: <Image size={18} />, label: 'Photos' },
  { icon: <Bell size={18} />, label: 'Messages' },
  { icon: <Settings size={18} />, label: 'Settings' },
  { icon: <LogOut size={18} />, label: 'Sign Out', danger: true },
];

export default function OwnerDashboardPage() {
  const navigate = useNavigate();
  const myRestaurant = restaurants[0]; // Istanbul Grill as demo

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.header}>
          <div className={styles.ownerBadge}>Owner Panel</div>
          <div className={styles.ownerName}>Ahmed Al-Farsi</div>
        </div>
        <nav className={styles.nav}>
          {OWNER_NAV.map((item, i) => (
            <button key={i} className={`${styles.navItem} ${item.active ? styles.active : ''} ${item.danger ? styles.danger : ''}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className={styles.main}>
        <div className={styles.topBar}>
          <div>
            <h2>Owner Dashboard</h2>
            <p>Manage your restaurant and track performance</p>
          </div>
          <div className={styles.topActions}>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/apply-verification')}>
              <Shield size={15} /> Apply Verification
            </button>
            <button className="btn btn-primary btn-sm">Add Restaurant</button>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {[
            { label: 'Profile Views', value: '1,245', change: '+18%', icon: <TrendingUp size={18} />, color: 'var(--primary)' },
            { label: 'Restaurant Reviews', value: '3,842', change: '+12%', icon: <Star size={18} />, color: 'var(--accent)' },
            { label: 'Bookings', value: '842', change: '+8%', icon: <CheckCircle size={18} />, color: '#7B1FA2' },
            { label: 'Reviews This Month', value: '128', change: '+3%', icon: <BarChart2 size={18} />, color: '#0288D1' },
          ].map((s, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statTop}>
                <div className={styles.statIcon} style={{ background: s.color + '18', color: s.color }}>{s.icon}</div>
                <span className={`badge badge-green`}>{s.change}</span>
              </div>
              <div className={styles.statVal}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className={styles.grid2}>
          {/* Verification Status */}
          <div className={styles.card}>
            <h3>Verification Status</h3>
            <div className={styles.certInfo}>
              <div className={styles.certLogo}><Shield size={24} /></div>
              <div>
                <div className={styles.certName}>{myRestaurant.name}</div>
                <div className={styles.certNum}>{myRestaurant.certificate_number}</div>
                <div className={styles.certDate}>Expiry: {myRestaurant.certificate_expiry}</div>
              </div>
              <span className="badge badge-green">✓ Active</span>
            </div>
            <div className={styles.certActions}>
              <button className="btn btn-outline btn-sm">Update Menu</button>
              <button className="btn btn-outline btn-sm">Upload Photos</button>
              <button className="btn btn-outline btn-sm">Edit Restaurant</button>
              <button className="btn btn-primary btn-sm">Promote Restaurant</button>
            </div>
          </div>

          {/* Charts */}
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <h3>Profile Views</h3>
              <span className="badge badge-gray">This Month</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-6)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="views" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Recent Reviews</h3>
            <button className="btn btn-ghost btn-sm">View all</button>
          </div>
          <div className={styles.reviewsList}>
            {[
              { user: 'Ahmed R.', rating: 5, text: 'Absolutely amazing food. The lamb kebab was perfectly seasoned!', date: '2 days ago', avatar: 'https://i.pravatar.cc/36?img=1' },
              { user: 'Sara M.', rating: 4, text: 'Food quality is top-notch. Service was a little slow but excellent.', date: '5 days ago', avatar: 'https://i.pravatar.cc/36?img=2' },
            ].map((r, i) => (
              <div key={i} className={styles.reviewItem}>
                <img src={r.avatar} alt={r.user} className={styles.reviewAvatar} />
                <div className={styles.reviewContent}>
                  <div className={styles.reviewTop}>
                    <span className={styles.reviewUser}>{r.user}</span>
                    <div className="stars">{[...Array(5)].map((_, si) => <span key={si} className={`star ${si < r.rating ? '' : 'star-empty'}`}>★</span>)}</div>
                    <span className={styles.reviewDate}>{r.date}</span>
                  </div>
                  <p className={styles.reviewText}>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
