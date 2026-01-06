import React from 'react';
import { Phone, Heart } from 'lucide-react';

const EmergencyFooter = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.safetyBox}>
          <div style={styles.textGroup}>
            <p style={styles.title}>
              <Heart size={16} fill="currentColor" style={{ marginRight: 6 }} />
              You are not alone.
            </p>
            <p style={styles.subtext}>If you feel unsafe, please reach out.</p>
          </div>

          <div style={styles.actions}>
            <a href="tel:112" style={styles.emergencyBtn}>
              <Phone size={16} style={{ marginRight: 6 }} />
              Emergency: 112
            </a>
            <a href="tel:9152987821" style={styles.helplineBtn}>
              iCall: 91529-87821
            </a>
          </div>
        </div>
        <p style={styles.disclaimer}>
          This website offers distraction & support, not medical advice.
        </p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--color-bg-card)',
    borderTop: '1px solid rgba(0,0,0,0.03)',
    padding: 'var(--spacing-lg) 0',
    marginTop: 'auto',
    position: 'relative',
    zIndex: 10,
  },
  container: {
    minHeight: 'auto',
  },
  safetyBox: {
    backgroundColor: 'var(--color-card-help)', /* Soft pinkish/warm */
    border: 'none', /* Removed border */
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--spacing-lg)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--spacing-md)',
  },
  textGroup: {
    textAlign: 'center',
    color: 'var(--color-text-danger)', /* Muted rose text */
  },
  title: {
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '6px',
    fontSize: '1.05rem',
  },
  subtext: {
    fontSize: '0.95rem',
    opacity: 0.9,
    color: 'var(--color-text-secondary)',
  },
  actions: {
    display: 'flex',
    gap: 'var(--spacing-md)',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 'var(--spacing-xs)',
  },
  emergencyBtn: {
    backgroundColor: 'var(--color-danger)', /* Muted Muted Rose */
    color: 'white',
    padding: '10px 20px',
    borderRadius: 'var(--radius-pill)',
    fontSize: '0.95rem',
    fontWeight: '500',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 5px rgba(214, 162, 162, 0.4)',
  },
  helplineBtn: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-danger)',
    border: '1px solid var(--color-danger)',
    padding: '10px 20px',
    borderRadius: 'var(--radius-pill)',
    fontSize: '0.95rem',
    fontWeight: '500',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.2s ease',
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: '0.8rem',
    color: 'var(--color-text-secondary)',
    marginTop: 'var(--spacing-lg)',
    opacity: 0.7,
  }
};

export default EmergencyFooter;
