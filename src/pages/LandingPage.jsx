import React from 'react';
import { ArrowRight, Wind } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 'var(--spacing-2xl)' }}>
            <div className="fade-in" style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: 'var(--spacing-xl)',
                alignItems: 'center',
                textAlign: 'center',
                width: '100%',
                maxWidth: '600px', /* Tighter focus */
                margin: '0 auto'
            }}>
                <div className="content-side">
                    <h1 style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        lineHeight: 1.2,
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-text-primary)'
                    }}>
                        It’s okay to<br />
                        <span style={{ color: 'var(--color-primary)', fontStyle: 'italic' }}>feel this way.</span>
                    </h1>

                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-secondary)',
                        marginBottom: 'var(--spacing-2xl)',
                        maxWidth: '480px',
                        margin: '0 auto var(--spacing-2xl)'
                    }}>
                        A quiet space to calm your mind and release heavy thoughts. No judgment, just relief.
                    </p>

                    <button
                        className="btn-primary"
                        onClick={() => navigate('/home')}
                        style={{
                            padding: '16px 40px',
                            fontSize: '1.1rem'
                        }}
                    >
                        Enter Space <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                    </button>
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: 'var(--spacing-lg)', width: '100%', textAlign: 'center', opacity: 0.6 }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    <a href="tel:112" style={{ color: 'inherit', textDecoration: 'underline' }}>Need urgent help? Call 112</a>
                </p>
            </div>
        </div>
    );
};

export default LandingPage;
