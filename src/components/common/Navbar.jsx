import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Heart, Bell, ChevronDown, Globe, MapPin, User, LogOut, Settings, LayoutDashboard } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { user, savedRestaurants } = useApp();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Explore', to: '/search' },
    { label: 'Map', to: '/map' },
    { label: 'Blog', to: '/blog' },
    { label: 'Verify Certificate', to: '/verify-certificate' },
  ];

  return (
    <nav className={`${styles.nav} ${scrolled || !isHome ? styles.navScrolled : ''}`}>
      <div className="container">
        <div className={styles.navInner}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <span>هـ</span>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoMain}>Halal</span>
              <span className={styles.logoAccent}>Finder</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className={styles.links}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`${styles.link} ${location.pathname === link.to ? styles.linkActive : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            {/* Inline search (non-home pages) */}
            {!isHome && (
              <form onSubmit={handleSearch} className={styles.navSearch}>
                <Search size={15} />
                <input
                  placeholder="Search restaurants..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className={styles.navSearchInput}
                />
              </form>
            )}

            <Link to="/dashboard" className={styles.iconBtn} title="Saved">
              <Heart size={18} />
              {savedRestaurants.length > 0 && (
                <span className={styles.badge}>{savedRestaurants.length}</span>
              )}
            </Link>

            {/* User Menu */}
            <div className={styles.userMenuWrapper}>
              <button
                className={styles.userBtn}
                onClick={() => setUserMenuOpen(v => !v)}
              >
                <img src={user.avatar} alt={user.name} className={styles.avatar} />
                <span className={`${styles.userName} hidden-mobile`}>{user.name.split(' ')[0]}</span>
                <ChevronDown size={14} className={userMenuOpen ? styles.chevronOpen : ''} />
              </button>
              {userMenuOpen && (
                <div className={styles.userMenu}>
                  <div className={styles.userMenuHeader}>
                    <img src={user.avatar} alt={user.name} className={styles.userMenuAvatar} />
                    <div>
                      <div className={styles.userMenuName}>{user.name}</div>
                      <div className={styles.userMenuEmail}>{user.email}</div>
                    </div>
                  </div>
                  <div className={styles.userMenuDivider} />
                  <Link to="/dashboard" className={styles.userMenuItem} onClick={() => setUserMenuOpen(false)}>
                    <LayoutDashboard size={15} /> My Dashboard
                  </Link>
                  <Link to="/owner-dashboard" className={styles.userMenuItem} onClick={() => setUserMenuOpen(false)}>
                    <Globe size={15} /> Owner Dashboard
                  </Link>
                  <Link to="/admin" className={styles.userMenuItem} onClick={() => setUserMenuOpen(false)}>
                    <Settings size={15} /> Admin Panel
                  </Link>
                  <div className={styles.userMenuDivider} />
                  <button className={`${styles.userMenuItem} ${styles.userMenuItemDanger}`}>
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>

            <Link to="/auth" className="btn btn-primary btn-sm hidden-mobile">Sign In</Link>

            {/* Mobile Toggle */}
            <button className={styles.mobileToggle} onClick={() => setMobileOpen(v => !v)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={styles.mobileMenu}>
            <form onSubmit={handleSearch} className={styles.mobileSearch}>
              <Search size={16} />
              <input placeholder="Search restaurants..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </form>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className={styles.mobileLink}>{link.label}</Link>
            ))}
            <Link to="/auth" className="btn btn-primary w-full" style={{ marginTop: 12 }}>Sign In</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
