import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Globe, Clock, Star, Heart, Share2, Shield, ChevronLeft, CheckCircle, Wifi, Users, Baby } from 'lucide-react';
import restaurants from '../data/restaurants.json';
import reviews from '../data/reviews.json';
import { useApp } from '../context/AppContext';
import styles from './RestaurantDetailPage.module.css';

const TABS = ['Overview', 'Menu', 'Reviews', 'Photos', 'About'];

function StarRating({ rating, size = 14 }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ fontSize: size }} className={`star ${s <= Math.round(rating) ? '' : 'star-empty'}`}>★</span>
      ))}
    </div>
  );
}

const FEATURE_ICONS = {
  'Prayer Space': '🕌',
  'Wudu Available': '💧',
  'Family Friendly': '👨‍👩‍👧',
  'Free WiFi': '📶',
  'Wheelchair Accessible': '♿',
  'Takeaway Available': '📦',
  'Late Night': '🌙',
  'Budget Friendly': '💰',
  'Fine Dining': '🍽️',
  'Vegetarian Options': '🥗',
  'Romantic Setting': '🕯️',
  'Live Music': '🎵',
  'Delivery Available': '🛵',
  'Private Dining': '🚪',
  'Outdoor Seating': '🌿',
  'Catering Available': '🍴',
  'Group Bookings': '👥',
  'Bar (Alcohol-Free)': '🧃',
};

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleSave, isSaved, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('Overview');
  const [activePhoto, setActivePhoto] = useState(0);

  const restaurant = restaurants.find(r => r.id === id) || restaurants[0];
  const restaurantReviews = reviews.filter(r => r.restaurantId === restaurant.id);

  const handleSave = () => {
    toggleSave(restaurant.id);
    showToast(isSaved(restaurant.id) ? 'Removed from saved' : 'Restaurant saved!');
  };

  return (
    <div className={styles.page}>
      {/* Back */}
      <div className={styles.backBar}>
        <div className="container">
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ChevronLeft size={18} /> Back to results
          </button>
        </div>
      </div>

      {/* Hero Photos */}
      <div className={styles.gallery}>
        <div className={styles.galleryMain}>
          <img src={restaurant.photos[activePhoto]} alt={restaurant.name} />
        </div>
        <div className={styles.galleryThumbs}>
          {restaurant.photos.map((photo, i) => (
            <button key={i} className={`${styles.thumb} ${i === activePhoto ? styles.thumbActive : ''}`} onClick={() => setActivePhoto(i)}>
              <img src={photo} alt={`Photo ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* ─── Main Content ─── */}
          <main className={styles.main}>
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerTop}>
                <div>
                  <div className={styles.headerBadges}>
                    <span className="halal-badge"><span className="halal-dot" />100% Halal Certified</span>
                    {restaurant.awards?.map(a => (
                      <span key={a} className="badge badge-gold">🏆 {a}</span>
                    ))}
                  </div>
                  <h1 className={styles.name}>{restaurant.name}</h1>
                  <p className={styles.cuisine}>{restaurant.cuisine.join(' · ')}</p>
                </div>
                <div className={styles.headerActions}>
                  <button className={`${styles.actionBtn} ${isSaved(restaurant.id) ? styles.savedBtn : ''}`} onClick={handleSave}>
                    <Heart size={18} fill={isSaved(restaurant.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button className={styles.actionBtn}><Share2 size={18} /></button>
                  <button className="btn btn-primary">Get Directions</button>
                  <button className="btn btn-outline">Call</button>
                </div>
              </div>

              <div className={styles.quickInfo}>
                <div className={styles.quickInfoItem}>
                  <StarRating rating={restaurant.avg_rating} size={16} />
                  <span className={styles.ratingNum}>{restaurant.avg_rating}</span>
                  <span className={styles.reviewCount}>({restaurant.total_reviews_count} reviews)</span>
                </div>
                <div className={styles.quickInfoDot} />
                <MapPin size={14} /><span>{restaurant.address}</span>
                <div className={styles.quickInfoDot} />
                <Clock size={14} /><span>{restaurant.open_hours}</span>
                <div className={styles.quickInfoDot} />
                <span className={styles.price}>{restaurant.price_range}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
              {TABS.map(tab => (
                <button
                  key={tab}
                  className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  {tab === 'Reviews' && <span className={styles.tabBadge}>{restaurantReviews.length || restaurant.total_reviews_count}</span>}
                  {tab === 'Photos' && <span className={styles.tabBadge}>{restaurant.photos.length}</span>}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'Overview' && (
              <div className={styles.tabContent}>
                <section className={styles.section}>
                  <h3>About</h3>
                  <p>{restaurant.description}</p>
                </section>

                <section className={styles.section}>
                  <h3>Facilities</h3>
                  <div className={styles.featuresGrid}>
                    {restaurant.features?.map(f => (
                      <div key={f} className={styles.featureItem}>
                        <span className={styles.featureIcon}>{FEATURE_ICONS[f] || '✓'}</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {restaurantReviews.length > 0 && (
                  <section className={styles.section}>
                    <h3>Recent Reviews</h3>
                    <div className={styles.reviewsList}>
                      {restaurantReviews.map(review => (
                        <div key={review.id} className={styles.reviewCard}>
                          <div className={styles.reviewHeader}>
                            <img src={review.avatar} alt={review.user} className={styles.reviewAvatar} />
                            <div>
                              <div className={styles.reviewUser}>{review.user}</div>
                              <div className={styles.reviewDate}>{review.date}</div>
                            </div>
                            <div className={styles.reviewRating}>
                              <StarRating rating={review.rating} />
                            </div>
                          </div>
                          <h4 className={styles.reviewTitle}>{review.title}</h4>
                          <p className={styles.reviewText}>{review.text}</p>
                          <div className={styles.reviewFooter}>
                            <span>{review.helpful} people found this helpful</span>
                            <button className="btn btn-ghost btn-sm">👍 Helpful</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {activeTab === 'Photos' && (
              <div className={styles.tabContent}>
                <div className={styles.photosGrid}>
                  {restaurant.photos.map((p, i) => (
                    <img key={i} src={p} alt={`Photo ${i + 1}`} className={styles.photoGridItem} onClick={() => setActivePhoto(i)} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Reviews' && (
              <div className={styles.tabContent}>
                <div className={styles.reviewsOverview}>
                  <div className={styles.overallRating}>
                    <div className={styles.bigRating}>{restaurant.avg_rating}</div>
                    <StarRating rating={restaurant.avg_rating} size={20} />
                    <div className={styles.totalReviews}>{restaurant.total_reviews_count} reviews</div>
                  </div>
                </div>
                <div className={styles.reviewsList}>
                  {restaurantReviews.map(review => (
                    <div key={review.id} className={styles.reviewCard}>
                      <div className={styles.reviewHeader}>
                        <img src={review.avatar} alt={review.user} className={styles.reviewAvatar} />
                        <div>
                          <div className={styles.reviewUser}>{review.user}</div>
                          <div className={styles.reviewDate}>{review.date}</div>
                        </div>
                        <div className={styles.reviewRating}><StarRating rating={review.rating} /></div>
                      </div>
                      <h4 className={styles.reviewTitle}>{review.title}</h4>
                      <p className={styles.reviewText}>{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === 'Menu' || activeTab === 'About') && (
              <div className={styles.tabContent}>
                <div className={styles.placeholder}>
                  <div className={styles.placeholderIcon}>🍽️</div>
                  <h3>{activeTab === 'Menu' ? 'Menu coming soon' : 'Full details coming soon'}</h3>
                  <p>This section will be populated from the backend database.</p>
                </div>
              </div>
            )}
          </main>

          {/* ─── Sidebar ─── */}
          <aside className={styles.sidebar}>
            {/* Halal Certificate */}
            <div className={styles.certCard}>
              <div className={styles.certHeader}>
                <div className={styles.certLogo}>
                  <Shield size={20} />
                </div>
                <div>
                  <div className={styles.certTitle}>Halal Certificate</div>
                  <div className={styles.certStatus}>✓ Verified</div>
                </div>
              </div>
              <div className={styles.certDetails}>
                <div className={styles.certRow}>
                  <span>Authority</span>
                  <span>{restaurant.halal_authority}</span>
                </div>
                <div className={styles.certRow}>
                  <span>Certificate No.</span>
                  <span>{restaurant.certificate_number}</span>
                </div>
                <div className={styles.certRow}>
                  <span>Issue Date</span>
                  <span>{restaurant.certificate_issued}</span>
                </div>
                <div className={styles.certRow}>
                  <span>Expiry Date</span>
                  <span>{restaurant.certificate_expiry}</span>
                </div>
              </div>
              <button className="btn btn-outline btn-sm w-full" onClick={() => navigate('/verify-certificate')}>
                <Shield size={14} /> View Certificate
              </button>
            </div>

            {/* Contact */}
            <div className={styles.contactCard}>
              <h4>Contact & Info</h4>
              <div className={styles.contactList}>
                <div className={styles.contactItem}><MapPin size={15} /><span>{restaurant.address}</span></div>
                <div className={styles.contactItem}><Clock size={15} /><span>{restaurant.open_hours}</span></div>
                {restaurant.phone && <div className={styles.contactItem}><Phone size={15} /><span>{restaurant.phone}</span></div>}
                {restaurant.website && <div className={styles.contactItem}><Globe size={15} /><a href={restaurant.website} target="_blank" rel="noreferrer">{restaurant.website}</a></div>}
              </div>
            </div>

            {/* Map placeholder */}
            <div className={styles.mapCard}>
              <div className={styles.mapPlaceholder} onClick={() => navigate('/map')}>
                <div className={styles.mapOverlay}>
                  <button className="btn btn-white btn-sm">View on Map</button>
                </div>
                <img src={`https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${restaurant.longitude},${restaurant.latitude},13/320x200?access_token=pk.placeholder`}
                  alt="Map"
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <div className={styles.mapFallback}>
                  <MapPin size={32} />
                  <span>{restaurant.city}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
