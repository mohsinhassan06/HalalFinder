import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle, MapPin, Building, FileText, ImageIcon } from 'lucide-react';
import styles from './ApplyVerificationPage.module.css';

export default function ApplyVerificationPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Final submit
      navigate('/owner-dashboard');
    }
  };

  return (
    <div className={styles.page}>
      <div className="container-sm">
        <div className={styles.header}>
          <h2>Apply for Halal Verification</h2>
          <p>Join thousands of verified restaurants on HalalFinder</p>
        </div>

        {/* Stepper */}
        <div className={styles.stepper}>
          {[
            { num: 1, label: 'Restaurant Info', icon: <Building size={16} /> },
            { num: 2, label: 'Documents', icon: <FileText size={16} /> },
            { num: 3, label: 'Photos', icon: <ImageIcon size={16} /> },
            { num: 4, label: 'Review & Submit', icon: <CheckCircle size={16} /> },
          ].map((s, i) => (
            <div key={s.num} className={`${styles.step} ${step >= s.num ? styles.stepActive : ''}`}>
              <div className={styles.stepNum}>{step > s.num ? <CheckCircle size={14} /> : s.num}</div>
              <span className={styles.stepLabel}>{s.label}</span>
              {i < 3 && <div className={styles.stepLine} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className={styles.formCard}>
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Restaurant Information</h3>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Restaurant Name</label>
                    <input type="text" className="form-input" placeholder="e.g. Istanbul Grill" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cuisine Type</label>
                    <select className="form-input form-select" required>
                      <option value="">Select Cuisine</option>
                      <option>Turkish</option>
                      <option>Pakistani</option>
                      <option>Indian</option>
                      <option>Moroccan</option>
                      <option>Middle Eastern</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Description</label>
                  <textarea className="form-input" rows={3} placeholder="Tell us about your restaurant..." required></textarea>
                </div>

                <h4 style={{ marginTop: 24, marginBottom: 12 }}>Location</h4>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Country</label>
                    <select className="form-input form-select" required>
                      <option value="">Select Country</option>
                      <option>United Kingdom</option>
                      <option>Turkey</option>
                      <option>France</option>
                      <option>Germany</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input type="text" className="form-input" placeholder="e.g. London" required />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Full Address</label>
                  <input type="text" className="form-input" placeholder="123 Oxford Street, London, UK" required />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Halal Certification Documents</h3>
                <p style={{ color: 'var(--gray-3)', fontSize: '0.9rem', marginBottom: 20 }}>
                  Upload valid halal certificates from recognized authorities. If you are Muslim-owned without official certification, please upload a signed declaration.
                </p>

                <div className="form-group">
                  <label className="form-label">Certification Authority</label>
                  <select className="form-input form-select" required>
                    <option value="">Select Authority</option>
                    <option>HFA (UK)</option>
                    <option>HMC (UK)</option>
                    <option>AVS (France)</option>
                    <option>JAKIM (Malaysia)</option>
                    <option>Other / Self-Certified</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginTop: 16 }}>
                  <label className="form-label">Certificate Number (Optional)</label>
                  <input type="text" className="form-input" placeholder="e.g. HFA-2024-XXXX" />
                </div>

                <div className={styles.uploadArea} style={{ marginTop: 20 }}>
                  <Upload size={32} color="var(--primary)" style={{ marginBottom: 10 }} />
                  <h4>Upload Certificate (PDF, JPG, PNG)</h4>
                  <p>Drag and drop or click to browse</p>
                  <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 12 }}>Browse Files</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Restaurant Photos</h3>
                <p style={{ color: 'var(--gray-3)', fontSize: '0.9rem', marginBottom: 20 }}>
                  High-quality photos attract more diners. Upload at least 3 photos (exterior, interior, food).
                </p>

                <div className={styles.uploadArea}>
                  <ImageIcon size={32} color="var(--primary)" style={{ marginBottom: 10 }} />
                  <h4>Upload Photos (JPG, PNG)</h4>
                  <p>Max 5MB per image</p>
                  <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 12 }}>Browse Files</button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className={styles.stepContent}>
                <div className={styles.successIcon}>
                  <CheckCircle size={48} />
                </div>
                <h3 className={styles.stepTitle} style={{ textAlign: 'center' }}>Review & Submit</h3>
                <p style={{ textAlign: 'center', color: 'var(--gray-3)', marginBottom: 24 }}>
                  Please review the information you provided. By submitting, you agree to our Terms of Service.
                </p>

                <div className={styles.reviewBox}>
                  <h4>Restaurant Info</h4>
                  <p><strong>Name:</strong> Istanbul Grill</p>
                  <p><strong>Location:</strong> London, United Kingdom</p>
                  <p><strong>Cuisine:</strong> Turkish</p>
                  <hr style={{ margin: '16px 0', borderTop: '1px solid var(--gray-6)' }} />
                  <h4>Documents</h4>
                  <p><strong>Authority:</strong> HFA (UK)</p>
                  <p><strong>Files:</strong> certificate_2024.pdf</p>
                </div>
              </div>
            )}

            <div className={styles.formActions}>
              {step > 1 && (
                <button type="button" className="btn btn-outline" onClick={() => setStep(step - 1)}>
                  Back
                </button>
              )}
              <div style={{ flex: 1 }} />
              <button type="submit" className="btn btn-primary">
                {step === 4 ? 'Submit Application' : 'Next Step'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
