import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Globe, Smartphone } from 'lucide-react';
import styles from './AuthPage.module.css';

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className={styles.page}>
      {/* Left Panel */}
      <div className={styles.left}>
        <div className={styles.leftBg} />
        <div className={styles.leftOverlay} />
        <div className={styles.leftContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}><span>هـ</span></div>
            <div>
              <span className={styles.logoMain}>Halal</span>
              <span className={styles.logoAccent}>Finder</span>
            </div>
          </div>
          <h2 className={styles.leftTitle}>Welcome Back!</h2>
          <p className={styles.leftDesc}>Sign in to continue your halal food journey.</p>
          <ul className={styles.benefits}>
            <li>💾 Save your favourite restaurants</li>
            <li>⭐ Write and read trusted reviews</li>
            <li>📍 Get personalised recommendations</li>
            <li>🔔 Write reviews and share with friends</li>
          </ul>
          <div className={styles.leftStats}>
            <div><strong>100K+</strong><span>Restaurants</span></div>
            <div><strong>2M+</strong><span>Travellers</span></div>
            <div><strong>50+</strong><span>Countries</span></div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.right}>
        <div className={styles.formCard}>
          {/* Tabs */}
          <div className={styles.modeTabs}>
            <button className={`${styles.modeTab} ${mode === 'signin' ? styles.modeTabActive : ''}`} onClick={() => setMode('signin')}>Sign In</button>
            <button className={`${styles.modeTab} ${mode === 'signup' ? styles.modeTabActive : ''}`} onClick={() => setMode('signup')}>Sign Up</button>
          </div>

          <h2 className={styles.formTitle}>{mode === 'signin' ? 'Sign In to Your Account' : 'Create Your Account'}</h2>
          <p className={styles.formSubtitle}>{mode === 'signin' ? 'Find your next halal meal' : 'Join millions of Muslim travellers'}</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className={styles.inputWrap}>
                  <User size={16} className={styles.inputIcon} />
                  <input
                    id="auth-name"
                    type="text" placeholder="Ahmed Al-Farsi"
                    value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className={`form-input ${styles.paddedInput}`} required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className={styles.inputWrap}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  id="auth-email"
                  type="email" placeholder="ahmed@example.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className={`form-input ${styles.paddedInput}`} required
                />
              </div>
            </div>

            <div className="form-group">
              <div className={styles.passLabel}>
                <label className="form-label">Password</label>
                {mode === 'signin' && <button type="button" className={styles.forgotLink}>Forgot password?</button>}
              </div>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  id="auth-password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className={`form-input ${styles.paddedInput} ${styles.paddedInputRight}`} required
                />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(v => !v)}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button id="auth-submit-btn" type="submit" className="btn btn-primary w-full btn-lg">
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className={styles.divider}><span>or continue with</span></div>

          <div className={styles.socialBtns}>
            <button className={styles.socialBtn}><Globe size={18} /> Google</button>
            <button className={styles.socialBtn}><Smartphone size={18} /> Apple</button>
          </div>

          <p className={styles.switchMode}>
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button className={styles.switchLink} onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}>
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
