import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Globe, MessageCircle, Hash, Video } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}><span>هـ</span></div>
              <div>
                <span className={styles.logoMain}>Halal</span>
                <span className={styles.logoAccent}>Finder</span>
              </div>
            </div>
            <p className={styles.desc}>Discover, review, and save the best halal restaurants around the world. Your ultimate guide to halal dining.</p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}><Hash size={18} /></a>
              <a href="#" className={styles.socialLink}><MessageCircle size={18} /></a>
              <a href="#" className={styles.socialLink}><Globe size={18} /></a>
              <a href="#" className={styles.socialLink}><Video size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Discover</h4>
            <ul className={styles.linkList}>
              {[
                { label: 'Search Restaurants', to: '/search' },
                { label: 'Interactive Map', to: '/map' },
                { label: 'Popular Countries', to: '/search' },
                { label: 'Blog & Guides', to: '/blog' },
                { label: 'AI Food Assistant', to: '/ai-assistant' },
              ].map(l => <li key={l.to}><Link to={l.to} className={styles.footerLink}>{l.label}</Link></li>)}
            </ul>
          </div>

          {/* Business */}
          <div>
            <h4 className={styles.colTitle}>For Business</h4>
            <ul className={styles.linkList}>
              {[
                { label: 'List Your Restaurant', to: '/apply-verification' },
                { label: 'Halal Certification', to: '/apply-verification' },
                { label: 'Owner Dashboard', to: '/owner-dashboard' },
                { label: 'Verify Certificate', to: '/verify-certificate' },
              ].map(l => <li key={l.to}><Link to={l.to} className={styles.footerLink}>{l.label}</Link></li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li><MapPin size={14} /> London, United Kingdom</li>
              <li><Mail size={14} /> hello@halalfinder.com</li>
              <li><Phone size={14} /> +44 20 1234 5678</li>
            </ul>
            <div className={styles.certBadge}>
              <div className={styles.certIcon}>✓</div>
              <div>
                <div className={styles.certTitle}>Verified Platform</div>
                <div className={styles.certSub}>100,000+ Halal restaurants</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 HalalFinder. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
