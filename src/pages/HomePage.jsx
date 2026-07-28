import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Shield, Users, Award, ChevronRight, TrendingUp, Globe, CheckCircle } from 'lucide-react';
import countries from '../data/countries.json';
import restaurants from '../data/restaurants.json';
import styles from './HomePage.module.css';

const FEATURES = [
  { icon: <Shield size={20} />, label: '100% Halal Certified', desc: 'Every restaurant verified' },
  { icon: <Users size={20} />, label: 'Muslim Owned', desc: 'Support local businesses' },
  { icon: <Award size={20} />, label: 'Prayer Facilities', desc: 'Nearby mosques & spaces' },
  { icon: <CheckCircle size={20} />, label: 'Safe & Hygienic', desc: 'Health inspected kitchens' },
  { icon: <Globe size={20} />, label: 'Open Now', desc: 'Real-time availability' },
];

const STATS = [
  { value: '100K+', label: 'Restaurants', icon: <Globe size={22} /> },
  { value: '50+', label: 'Countries', icon: <MapPin size={22} /> },
  { value: '2M+', label: 'Reviews', icon: <Star size={22} /> },
  { value: '98%', label: 'Verified', icon: <Shield size={22} /> },
];

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(s => (
        <span key={s} className={`star ${s <= Math.round(rating) ? '' : 'star-empty'}`}>★</span>
      ))}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location)}`);
  };

  const featured = restaurants.filter(r => r.halal_certified).slice(0, 6);

  return (
    <div className={styles.page}>
      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroOverlay} />
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop" alt="Halal restaurant" className={styles.heroBgImg} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <div className={`badge badge-gold ${styles.heroBadge}`}>
              <span>✦</span> 100% Halal Certified Restaurants
            </div>
            <h1 className={styles.heroTitle}>
              Find Halal Restaurants{' '}
              <span className={styles.heroHighlight}>Anywhere</span>{' '}
              in the World
            </h1>
            <p className={styles.heroSubtitle}>
              Discover 100,000+ certified halal restaurants, read verified reviews and enjoy your halal journey with peace of mind.
            </p>

            {/* Search Box */}
            <form onSubmit={handleSearch} className={styles.searchBox}>
              <div className={styles.searchField}>
                <Search size={18} className={styles.searchIcon} />
                <input
                  id="hero-search-input"
                  placeholder="Search restaurants, cuisine..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
              <div className={styles.searchDivider} />
              <div className={styles.searchField}>
                <MapPin size={18} className={styles.searchIcon} />
                <input
                  id="hero-location-input"
                  placeholder="Select location"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
              <button type="submit" id="hero-search-btn" className={`btn btn-primary btn-lg ${styles.searchBtn}`}>
                Search
              </button>
            </form>

            {/* Quick searches */}
            <div className={styles.quickSearches}>
              <span>Popular:</span>
              {['London', 'Istanbul', 'Paris', 'Dubai', 'Berlin'].map(city => (
                <button
                  key={city}
                  className={styles.quickTag}
                  onClick={() => navigate(`/search?loc=${city}`)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Strip */}
        <div className={styles.featureStrip}>
          <div className="container">
            <div className={styles.featureList}>
              {FEATURES.map((f, i) => (
                <div key={i} className={styles.featureItem}>
                  <div className={styles.featureIcon}>{f.icon}</div>
                  <div>
                    <div className={styles.featureLabel}>{f.label}</div>
                    <div className={styles.featureDesc}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.statCard}>
                <div className={styles.statIcon}>{s.icon}</div>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Popular Countries ─── */}
      <section className={`section ${styles.countriesSection}`}>
        <div className="container">
          <div className={`flex items-center justify-between ${styles.sectionHead}`}>
            <div>
              <h2 className="section-title">Explore Popular Countries</h2>
              <p className="section-subtitle">Find halal restaurants across the globe</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/search')}>
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className={styles.countriesGrid}>
            {countries.map(country => (
              <button
                key={country.id}
                className={styles.countryCard}
                onClick={() => navigate(`/search?country=${country.name}`)}
              >
                <img src={country.image} alt={country.name} className={styles.countryImg} />
                <div className={styles.countryOverlay} />
                <div className={styles.countryContent}>
                  <span className={styles.countryFlag}>{country.flag}</span>
                  <div className={styles.countryName}>{country.name}</div>
                  <div className={styles.countryCount}>{country.restaurantCount.toLocaleString()} restaurants</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Restaurants ─── */}
      <section className={`section ${styles.featuredSection}`}>
        <div className="container">
          <div className={`flex items-center justify-between ${styles.sectionHead}`}>
            <div>
              <h2 className="section-title">Top Rated Halal Restaurants</h2>
              <p className="section-subtitle">Verified and loved by the community</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/search')}>
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className={styles.restaurantGrid}>
            {featured.map(r => (
              <button
                key={r.id}
                className={styles.restaurantCard}
                onClick={() => navigate(`/restaurant/${r.id}`)}
              >
                <div className={styles.restaurantImgWrap}>
                  <img src={r.photos[0]} alt={r.name} className={styles.restaurantImg} />
                  <div className={styles.halalBadge}>
                    <span className="halal-badge"><span className="halal-dot" />100% Halal</span>
                  </div>
                </div>
                <div className={styles.restaurantBody}>
                  <div className={styles.restaurantHeader}>
                    <h4 className={styles.restaurantName}>{r.name}</h4>
                    <div className={styles.restaurantRating}>
                      <Star size={13} fill="var(--accent)" color="var(--accent)" />
                      <span>{r.avg_rating}</span>
                    </div>
                  </div>
                  <div className={styles.restaurantMeta}>
                    <MapPin size={13} /> {r.city}, {r.country}
                  </div>
                  <div className={styles.restaurantCuisines}>
                    {r.cuisine.slice(0, 2).map(c => <span key={c} className="tag">{c}</span>)}
                  </div>
                  <div className={styles.restaurantFooter}>
                    <span className={styles.reviewCount}>{r.total_reviews_count} reviews</span>
                    <span className={styles.priceLevel}>{r.price_level}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className={`section ${styles.howSection}`}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <h2>How HalalFinder Works</h2>
            <p className="section-subtitle">Simple steps to find your next halal meal</p>
          </div>
          <div className={styles.stepsGrid}>
            {[
              { step: '01', title: 'Search', desc: 'Enter your city or cuisine. Filter by halal authority, price range and more.', icon: <Search size={28} /> },
              { step: '02', title: 'Verify', desc: 'Check real halal certificates issued by recognised authorities worldwide.', icon: <Shield size={28} /> },
              { step: '03', title: 'Discover', desc: 'Read reviews from Muslim travellers and find your perfect restaurant.', icon: <Star size={28} /> },
              { step: '04', title: 'Enjoy', desc: 'Dine with full confidence knowing your meal is 100% halal certified.', icon: <Award size={28} /> },
            ].map(s => (
              <div key={s.step} className={styles.stepCard}>
                <div className={styles.stepNum}>{s.step}</div>
                <div className={styles.stepIcon}>{s.icon}</div>
                <h4 className={styles.stepTitle}>{s.title}</h4>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaText}>
              <h2>Own a Halal Restaurant?</h2>
              <p>Get your restaurant halal certified and listed on HalalFinder. Reach millions of Muslim diners worldwide.</p>
            </div>
            <div className={styles.ctaBtns}>
              <button className="btn btn-white btn-lg" onClick={() => navigate('/apply-verification')}>
                Apply for Certification
              </button>
              <button className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }} onClick={() => navigate('/auth')}>
                Register Your Restaurant
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
