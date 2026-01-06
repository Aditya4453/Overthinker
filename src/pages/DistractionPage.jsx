import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Grid, PenTool } from 'lucide-react';
import PopGame from '../components/PopGame';
import CanvasDraw from '../components/CanvasDraw';

const DistractionPage = () => {
    const navigate = useNavigate();
    const [tab, setTab] = useState('POP');

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-lg)' }}>
            <button onClick={() => navigate('/home')} className="btn-ghost" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center' }}>
                <ArrowLeft size={16} style={{ marginRight: 4 }} /> Back
            </button>

            <header className="fade-in text-center" style={{ margin: 'var(--spacing-md) 0' }}>
                <h2 style={{ fontSize: '1.8rem', color: 'var(--color-primary)' }}>Take a break.</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>Focus on something simple.</p>
            </header>

            <div className="flex-center" style={{ gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                <button
                    className={tab === 'POP' ? 'btn-primary' : 'btn-ghost'}
                    onClick={() => setTab('POP')}
                >
                    <Grid size={18} style={{ marginRight: 6 }} /> Pop It
                </button>
                {/* Placeholder for Canvas, or just another simple game */}
                <button
                    className={tab === 'DRAW' ? 'btn-primary' : 'btn-ghost'}
                    // For now just toggle
                    onClick={() => setTab('DRAW')}
                >
                    <PenTool size={18} style={{ marginRight: 6 }} /> Just Breathe
                </button>
            </div>

            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', width: '100%' }}>
                {tab === 'POP' ? <PopGame /> : <CanvasDraw />}
            </div>
        </div>
    );
};

export default DistractionPage;
