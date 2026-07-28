import { useNavigate } from 'react-router-dom';
import { Heart, Star, MapPin, Bookmark, Settings, Bell, User, LogOut, Map, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import restaurants from '../data/restaurants.json';
import styles from './UserDashboardPage.module.css';

const NAV_ITEMS = [
  { icon: <User size={18} />, label: 'Dashboard', active: true },
  { icon: <Heart size={18} />, label: 'Saved Restaurants' },
  { icon: <Star size={18} />, label: 'My Reviews' },
  { icon: <MapPin size={18} />, label: 'Visited Places' },
  { icon: <Map size={18} />, label: 'AI Recommendations' },
  { icon: <Bell size={18} />, label: 'Notifications' },
  { icon: <Settings size={18} />, label: 'Invite Settings' },
  { icon: <LogOut size={18} />, label: 'Sign Out', danger: true },
];

export default function UserDashboardPage() {
  const navigate = useNavigate();
  const { user, savedRestaurants, toggleSave } = useApp();
  const saved = restaurants.filter(r => savedRestaurants.includes(r.id));

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.userCard}>
          <img src={user.avatar} alt={user.name} className={styles.avatar} />
          <div className={styles.userName}>{user.name}</div>
          <div className={styles.userEmail}>{user.email}</div>
          <div className={styles.userRole}>Food Explorer 🌍</div>
        </div>
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item, i) => (
            <button key={i} className={`${styles.navItem} ${item.active ? styles.navItemActive : ''} ${item.danger ? styles.navItemDanger : ''}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Welcome */}
        <div className={styles.welcomeBanner}>
          <div>
            <h2>Welcome back, {user.name.split(' ')[0]}! 👋</h2>
            <p>Here's what's happening in your halal food journey.</p>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {[
            { label: 'Saved Restaurants', value: savedRestaurants.length, icon: <Heart size={20} />, color: '#e53935' },
            { label: 'Reviews Written', value: user.reviewCount, icon: <Star size={20} />, color: 'var(--accent)' },
            { label: 'Visited Places', value: user.visitedCount, icon: <MapPin size={20} />, color: 'var(--primary)' },
            { label: 'Contribution Points', value: user.contributionPoints, icon: <Bookmark size={20} />, color: '#7B1FA2' },
          ].map((stat, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: stat.color + '18', color: stat.color }}>{stat.icon}</div>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Saved Restaurants */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h3>Recently Saved</h3>
            <button className="btn btn-outline btn-sm">View all</button>
          </div>
          {saved.length === 0 ? (
            <div className={styles.empty}>
              <Heart size={48} />
              <h4>No saved restaurants yet</h4>
              <p>Explore and save your favourite halal spots!</p>
              <button className="btn btn-primary" onClick={() => navigate('/search')}>Explore Now</button>
            </div>
          ) : (
            <div className={styles.savedGrid}>
              {saved.map(r => (
                <div key={r.id} className={styles.savedCard} onClick={() => navigate(`/restaurant/${r.id}`)}>
                  <img src={r.photos[0]} alt={r.name} className={styles.savedImg} />
                  <div className={styles.savedBody}>
                    <div className={styles.savedName}>{r.name}</div>
                    <div className={styles.savedCity}><MapPin size={12} /> {r.city}</div>
                    <div className={styles.savedRating}>
                      <Star size={12} fill="var(--accent)" color="var(--accent)" />
                      {r.avg_rating} · {r.price_level}
                    </div>
                  </div>
                  <button className={styles.unsaveBtn} onClick={e => { e.stopPropagation(); toggleSave(r.id); }}>
                    <Heart size={14} fill="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className={styles.section}>
          <h3 style={{ marginBottom: 16 }}>Quick Actions</h3>
          <div className={styles.actionsGrid}>
            {[
              { label: 'Find Restaurants', icon: '🔍', action: () => navigate('/search') },
              { label: 'View Map', icon: '🗺️', action: () => navigate('/map') },
              { label: 'AI Assistant', icon: '🤖', action: () => navigate('/ai-assistant') },
              { label: 'Blog & Guides', icon: '📚', action: () => navigate('/blog') },
            ].map((a, i) => (
              <button key={i} className={styles.actionCard} onClick={a.action}>
                <div className={styles.actionIcon}>{a.icon}</div>
                <div className={styles.actionLabel}>{a.label}</div>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
