import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Star, SlidersHorizontal, Heart, X, ChevronDown, Map as MapIcon, List } from 'lucide-react';
import restaurants from '../data/restaurants.json';
import { useApp } from '../context/AppContext';
import styles from './SearchPage.module.css';

const CUISINES = ['All Cuisines', 'Turkish', 'Pakistani', 'Indian', 'Moroccan', 'Mediterranean', 'Persian', 'American', 'Middle Eastern'];
const PRICE_RANGES = ['Any', '$', '$$', '$$$'];
const SORT_OPTIONS = ['Most Relevant', 'Highest Rated', 'Most Reviews', 'Nearest'];

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(s => (
        <span key={s} className={`star ${s <= Math.round(rating) ? '' : 'star-empty'}`}>★</span>
      ))}
    </div>
  );
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toggleSave, isSaved, showToast } = useApp();

  const initialQuery = searchParams.get('q') || '';
  const initialLoc = searchParams.get('loc') || '';
  const initialCountry = searchParams.get('country') || '';

  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLoc || initialCountry);
  const [cuisine, setCuisine] = useState('All Cuisines');
  const [priceRange, setPriceRange] = useState('Any');
  const [sortBy, setSortBy] = useState('Most Relevant');
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('list');

  const filtered = useMemo(() => {
    let result = [...restaurants];

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.some(c => c.toLowerCase().includes(q)) ||
        r.city.toLowerCase().includes(q)
      );
    }
    if (location) {
      const l = location.toLowerCase();
      result = result.filter(r =>
        r.city.toLowerCase().includes(l) ||
        r.country.toLowerCase().includes(l)
      );
    }
    if (cuisine !== 'All Cuisines') {
      result = result.filter(r => r.cuisine.some(c => c.includes(cuisine)));
    }
    if (priceRange !== 'Any') {
      result = result.filter(r => r.price_level === priceRange);
    }
    if (minRating > 0) {
      result = result.filter(r => r.avg_rating >= minRating);
    }

    if (sortBy === 'Highest Rated') result.sort((a, b) => b.avg_rating - a.avg_rating);
    else if (sortBy === 'Most Reviews') result.sort((a, b) => b.total_reviews_count - a.total_reviews_count);
    else if (sortBy === 'Nearest') result.sort((a, b) => a.ranking - b.ranking);

    return result;
  }, [query, location, cuisine, priceRange, sortBy, minRating]);

  const handleSave = (e, id) => {
    e.stopPropagation();
    toggleSave(id);
    showToast(isSaved(id) ? 'Removed from saved' : 'Saved to your list');
  };

  return (
    <div className={styles.page}>
      {/* ─── Search Header ─── */}
      <div className={styles.searchHeader}>
        <div className="container">
          <div className={styles.searchBar}>
            <div className={styles.searchField}>
              <Search size={17} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search restaurants, cuisine..."
                className={styles.searchInput}
              />
            </div>
            <div className={styles.searchDivider} />
            <div className={styles.searchField}>
              <MapPin size={17} />
              <input
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="City or country"
                className={styles.searchInput}
              />
            </div>
            <button className="btn btn-primary" onClick={() => {}}>Search</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* ─── Filter Sidebar ─── */}
          <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}>
            <div className={styles.filterHeader}>
              <h3>Filters</h3>
              <button className={styles.clearBtn} onClick={() => { setCuisine('All Cuisines'); setPriceRange('Any'); setMinRating(0); }}>
                Clear All
              </button>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Location</label>
              <input
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="City, Country"
                className="form-input"
              />
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Restaurant Type</label>
              {['100% Halal Certified', 'Muslim Owned', 'Halal Options Available', 'Walk-In Available'].map(type => (
                <label key={type} className={styles.checkLabel}>
                  <input type="checkbox" className={styles.checkbox} defaultChecked={type === '100% Halal Certified'} />
                  <span>{type}</span>
                </label>
              ))}
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Cuisine</label>
              <select value={cuisine} onChange={e => setCuisine(e.target.value)} className="form-input form-select">
                {CUISINES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Price Range</label>
              <div className={styles.priceRow}>
                {PRICE_RANGES.map(p => (
                  <button
                    key={p}
                    className={`${styles.priceBtn} ${priceRange === p ? styles.priceBtnActive : ''}`}
                    onClick={() => setPriceRange(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Min Rating: {minRating > 0 ? `${minRating}+` : 'Any'}</label>
              <input
                type="range" min="0" max="5" step="0.5" value={minRating}
                onChange={e => setMinRating(parseFloat(e.target.value))}
                className={styles.rangeInput}
              />
              <div className={styles.ratingRow}>
                {[0, 3, 3.5, 4, 4.5].map(v => (
                  <button key={v} className={`${styles.ratingBtn} ${minRating === v ? styles.ratingBtnActive : ''}`} onClick={() => setMinRating(v)}>
                    {v === 0 ? 'Any' : `${v}+`}
                  </button>
                ))}
              </div>
            </div>

            <button className="btn btn-primary w-full" onClick={() => setShowFilters(false)}>
              Apply Filters
            </button>
          </aside>

          {/* ─── Results ─── */}
          <main className={styles.results}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
              <div className={styles.resultsCount}>
                <strong>{filtered.length}</strong> restaurants found
                {location && <span> in <strong>{location}</strong></span>}
              </div>
              <div className={styles.toolbarRight}>
                <div className={styles.sortSelect}>
                  <span>Sort by:</span>
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={styles.select}>
                    {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className={styles.viewToggle}>
                  <button className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`} onClick={() => setViewMode('list')}>
                    <List size={16} />
                  </button>
                  <button className={`${styles.viewBtn} ${viewMode === 'map' ? styles.viewBtnActive : ''}`} onClick={() => navigate('/map')}>
                    <MapIcon size={16} />
                  </button>
                </div>
                <button className={`btn btn-outline btn-sm ${styles.filterToggle}`} onClick={() => setShowFilters(v => !v)}>
                  <SlidersHorizontal size={15} /> Filters
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className={styles.cardList}>
              {filtered.length === 0 ? (
                <div className={styles.empty}>
                  <Search size={48} />
                  <h3>No restaurants found</h3>
                  <p>Try adjusting your filters or search terms</p>
                </div>
              ) : (
                filtered.map(r => (
                  <div
                    key={r.id}
                    className={styles.restaurantCard}
                    onClick={() => navigate(`/restaurant/${r.id}`)}
                  >
                    <div className={styles.cardImgWrap}>
                      <img src={r.photos[0]} alt={r.name} className={styles.cardImg} />
                      <button
                        className={`${styles.saveBtn} ${isSaved(r.id) ? styles.saveBtnActive : ''}`}
                        onClick={e => handleSave(e, r.id)}
                      >
                        <Heart size={16} fill={isSaved(r.id) ? 'currentColor' : 'none'} />
                      </button>
                      {r.awards?.length > 0 && (
                        <div className={styles.awardBadge}>⭐ Top Pick</div>
                      )}
                    </div>
                    <div className={styles.cardBody}>
                      <div className={styles.cardTop}>
                        <div>
                          <div className={styles.cardNameRow}>
                            <h3 className={styles.cardName}>{r.name}</h3>
                            <span className="halal-badge"><span className="halal-dot" />100% Halal</span>
                          </div>
                          <div className={styles.cardMeta}>
                            <MapPin size={13} /> {r.address}
                          </div>
                        </div>
                        <div className={styles.cardRating}>
                          <div className={styles.ratingNum}>{r.avg_rating}</div>
                          <StarRating rating={r.avg_rating} />
                          <div className={styles.ratingCount}>{r.total_reviews_count} reviews</div>
                        </div>
                      </div>

                      <div className={styles.cardMiddle}>
                        <div className={styles.cardCuisines}>
                          {r.cuisine.map(c => <span key={c} className="tag">{c}</span>)}
                        </div>
                        <div className={styles.cardFeatures}>
                          {r.features?.slice(0, 3).map(f => (
                            <span key={f} className="badge badge-green">✓ {f}</span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.cardBottom}>
                        <div className={styles.cardInfo}>
                          <span className={styles.openBadge}>● Open Now</span>
                          <span className={styles.hours}>{r.open_hours}</span>
                        </div>
                        <div className={styles.cardPrice}>
                          <span className={styles.priceRange}>{r.price_range}</span>
                          <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/restaurant/${r.id}`); }}>
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
