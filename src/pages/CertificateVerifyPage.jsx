import { useState } from 'react';
import { Shield, Search, CheckCircle, AlertTriangle, Building, Calendar, MapPin } from 'lucide-react';
import styles from './CertificateVerifyPage.module.css';

const MOCK_CERT = {
  id: 'HFA-2024-8921',
  restaurant: 'Istanbul Grill',
  location: 'London, United Kingdom',
  authority: 'Halal Food Authority (HFA)',
  issueDate: '2024-01-15',
  expiryDate: '2025-01-14',
  status: 'valid', // valid, expired, invalid
};

export default function CertificateVerifyPage() {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock API call
    setTimeout(() => {
      if (certId === 'HFA-2024-8921') {
        setResult(MOCK_CERT);
      } else {
        setResult({ status: 'invalid' });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className="container-sm text-center">
          <Shield size={48} className={styles.heroIcon} />
          <h1>Verify Halal Certificate</h1>
          <p className={styles.heroSubtitle}>
            Enter the certificate number to instantly verify its authenticity and current status against our database of recognized halal authorities.
          </p>

          <form onSubmit={handleVerify} className={styles.searchBox}>
            <Search className={styles.searchIcon} size={20} />
            <input
              type="text"
              placeholder="Enter Certificate No. (e.g. HFA-2024-8921)"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify Now'}
            </button>
          </form>
        </div>
      </div>

      <div className="container-sm" style={{ paddingBottom: 64 }}>
        {result && (
          <div className={`${styles.resultCard} ${styles[`result-${result.status}`]}`}>
            {result.status === 'valid' ? (
              <>
                <div className={styles.resultHeader}>
                  <div className={styles.resultIconWrap}><CheckCircle size={32} /></div>
                  <div>
                    <h3 className={styles.resultTitle}>Certificate is Valid</h3>
                    <p className={styles.resultDesc}>This certificate is authentic and currently active.</p>
                  </div>
                </div>
                <div className={styles.resultDetails}>
                  <div className={styles.detailRow}>
                    <Building size={16} />
                    <span><strong>Restaurant:</strong> {result.restaurant}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <MapPin size={16} />
                    <span><strong>Location:</strong> {result.location}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <Shield size={16} />
                    <span><strong>Authority:</strong> {result.authority}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <Calendar size={16} />
                    <span><strong>Valid Until:</strong> {result.expiryDate}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className={styles.resultHeader}>
                <div className={styles.resultIconWrap} style={{ color: 'var(--danger)', background: 'rgba(229,57,53,0.1)' }}>
                  <AlertTriangle size={32} />
                </div>
                <div>
                  <h3 className={styles.resultTitle} style={{ color: 'var(--danger)' }}>Certificate Not Found or Invalid</h3>
                  <p className={styles.resultDesc}>We could not find a valid certificate matching this number. Please check for typos and try again.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
