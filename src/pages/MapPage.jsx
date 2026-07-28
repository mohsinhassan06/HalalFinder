import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, MapPin, X } from 'lucide-react';
import restaurants from '../data/restaurants.json';
import styles from './MapPage.module.css';

// Fix leaflet marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const halalIcon = new L.DivIcon({
  html: `<div style="background:#1B7A3E;width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <div style="transform:rotate(45deg);color:white;font-size:12px;font-weight:900;">H</div>
  </div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
});

export default function MapPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [showHalalOnly, setShowHalalOnly] = useState(true);

  const filtered = restaurants.filter(r => {
    const matchQuery = !query || r.name.toLowerCase().includes(query.toLowerCase()) || r.city.toLowerCase().includes(query.toLowerCase());
    const matchHalal = !showHalalOnly || r.halal_certified;
    return matchQuery && matchHalal;
  });

  const center = [51.505, -0.09]; // London default

  return (
    <div className={styles.page}>
      {/* Map Controls */}
      <div className={styles.mapControls}>
        <div className={styles.searchField}>
          <Search size={16} />
          <input placeholder="Search on map..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <label className={styles.toggle}>
          <input type="checkbox" checked={showHalalOnly} onChange={e => setShowHalalOnly(e.target.checked)} />
          <span className={styles.toggleLabel}>100% Halal Only</span>
        </label>
        <button className="btn btn-outline btn-sm"><Filter size={15} /> Filters</button>
      </div>

      {/* Sidebar list */}
      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <span className={styles.count}>{filtered.length} restaurants</span>
          </div>
          <div className={styles.cardList}>
            {filtered.map(r => (
              <button
                key={r.id}
                className={`${styles.mapCard} ${selected?.id === r.id ? styles.mapCardActive : ''}`}
                onClick={() => setSelected(r)}
              >
                <img src={r.photos[0]} alt={r.name} className={styles.cardImg} />
                <div className={styles.cardBody}>
                  <div className={styles.cardName}>{r.name}</div>
                  <div className={styles.cardMeta}><MapPin size={12} /> {r.city}</div>
                  <div className={styles.cardRating}>
                    <Star size={12} fill="var(--accent)" color="var(--accent)" />
                    <span>{r.avg_rating}</span>
                    <span className={styles.reviews}>({r.total_reviews_count})</span>
                  </div>
                  {r.halal_certified && <span className="halal-badge" style={{ fontSize: '0.65rem', padding: '2px 7px' }}><span className="halal-dot" />Halal</span>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className={styles.mapWrap}>
          <MapContainer center={center} zoom={5} className={styles.map}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {filtered.map(r => (
              <Marker
                key={r.id}
                position={[r.latitude, r.longitude]}
                icon={halalIcon}
                eventHandlers={{ click: () => setSelected(r) }}
              >
                <Popup>
                  <div className={styles.popup}>
                    <img src={r.photos[0]} alt={r.name} className={styles.popupImg} />
                    <div className={styles.popupBody}>
                      <div className={styles.popupName}>{r.name}</div>
                      <div className={styles.popupMeta}>{r.city}, {r.country}</div>
                      <div className={styles.popupRating}>
                        <Star size={12} fill="var(--accent)" color="var(--accent)" />
                        {r.avg_rating} · {r.price_level}
                      </div>
                      <button className="btn btn-primary btn-sm" style={{ marginTop: 8, width: '100%' }} onClick={() => navigate(`/restaurant/${r.id}`)}>
                        View Details
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Selected restaurant panel */}
          {selected && (
            <div className={styles.selectedPanel}>
              <button className={styles.closePanel} onClick={() => setSelected(null)}><X size={16} /></button>
              <img src={selected.photos[0]} alt={selected.name} className={styles.selectedImg} />
              <div className={styles.selectedBody}>
                <span className="halal-badge"><span className="halal-dot" />100% Halal</span>
                <h3 className={styles.selectedName}>{selected.name}</h3>
                <div className={styles.selectedMeta}><MapPin size={13} /> {selected.address}</div>
                <div className={styles.selectedRating}>
                  <Star size={13} fill="var(--accent)" color="var(--accent)" />
                  <strong>{selected.avg_rating}</strong>
                  <span>· {selected.total_reviews_count} reviews · {selected.price_level}</span>
                </div>
                <button className="btn btn-primary w-full" style={{ marginTop: 14 }} onClick={() => navigate(`/restaurant/${selected.id}`)}>
                  View Full Details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
