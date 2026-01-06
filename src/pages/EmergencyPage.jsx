import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Users, Shield } from 'lucide-react';

const EmergencyPage = () => {
    const navigate = useNavigate();

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-xl)', textAlign: 'center' }}>
            <div className="fade-in">
                <div style={{ color: '#E53E3E', marginBottom: 'var(--spacing-md)' }}>
                    <Shield size={64} />
                </div>

                <h1 style={{ color: '#C53030', marginBottom: 'var(--spacing-md)' }}>You are safe here.</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-xl)', maxWidth: '500px', margin: '0 auto var(--spacing-xl)' }}>
                    If you are in immediate danger or feeling unsafe, please reach out to professional support right now.
                </p>

                <div className="card" style={{ maxWidth: '400px', margin: '0 auto var(--spacing-lg)', border: '2px solid #FED7D7' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Helplines (India)</h3>

                    <a href="tel:112" className="btn-primary" style={{ width: '100%', marginBottom: 'var(--spacing-md)', backgroundColor: '#E53E3E', justifyContent: 'center' }}>
                        <Phone size={20} style={{ marginRight: 8 }} /> Call 112
                    </a>

                    <a href="tel:9152987821" className="btn-ghost" style={{ width: '100%', border: '1px solid #E2E8F0', justifyContent: 'center' }}>
                        iCall: 91529-87821
                    </a>
                </div>

                <div className="card" style={{ maxWidth: '400px', margin: '0 auto', background: '#F7FAFC' }}>
                    <Users size={32} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-sm)' }} />
                    <h3>Reach a loved one</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
                        Sometimes just hearing a familiar voice helps.
                    </p>
                    <button className="btn-ghost" onClick={() => window.location.href = "tel:"}>
                        Open Phone Dialler
                    </button>
                </div>

                <button className="btn-ghost" onClick={() => navigate('/home')} style={{ marginTop: 'var(--spacing-xl)' }}>
                    Return to Calm Space
                </button>
            </div>
        </div>
    );
};

export default EmergencyPage;
