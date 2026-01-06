import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BreathingExercise from '../components/BreathingExercise';
import GroundingExercise from '../components/GroundingExercise';
import { ArrowLeft } from 'lucide-react';

const CalmToolsPage = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState('BREATHE'); // BREATHE | GROUNDING | DONE

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-lg)' }}>
            <button onClick={() => navigate('/home')} className="btn-ghost" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center' }}>
                <ArrowLeft size={16} style={{ marginRight: 4 }} /> Back
            </button>

            {mode === 'DONE' ? (
                <div className="flex-center flex-col fade-in" style={{ flex: 1, textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', color: 'var(--color-success)', marginBottom: 'var(--spacing-md)' }}>Your body is calming down.</h2>
                    <p style={{ marginBottom: 'var(--spacing-xl)', fontSize: '1.2rem' }}>You are safe.</p>
                    <button className="btn-primary" onClick={() => navigate('/home')}>Return to Hub</button>
                </div>
            ) : (
                <>
                    <div className="flex-center" style={{ gap: 'var(--spacing-md)', margin: 'var(--spacing-lg) 0' }}>
                        <button
                            className={mode === 'BREATHE' ? 'btn-primary' : 'btn-ghost'}
                            onClick={() => setMode('BREATHE')}
                            style={mode === 'BREATHE' ? {} : { background: 'var(--color-bg-warm)' }}
                        >
                            Breathe
                        </button>
                        <button
                            className={mode === 'GROUNDING' ? 'btn-primary' : 'btn-ghost'}
                            onClick={() => setMode('GROUNDING')}
                            style={mode === 'GROUNDING' ? {} : { background: 'var(--color-bg-warm)' }}
                        >
                            Grounding
                        </button>
                    </div>

                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {mode === 'BREATHE' && <BreathingExercise />}
                        {mode === 'GROUNDING' && <GroundingExercise onComplete={() => setMode('DONE')} />}
                    </div>
                </>
            )}
        </div>
    );
};

export default CalmToolsPage;
