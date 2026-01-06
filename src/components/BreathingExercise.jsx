import React, { useState, useEffect } from 'react';

const BreathingExercise = () => {
    const [phase, setPhase] = useState('Inhale');
    // 4s Inhale, 4s Hold, 4s Exhale (Box breathing) or 4-7-8. 
    // Let's do simple 4-4-4 for simplicity and calm.

    return (
        <div className="flex-center flex-col fade-in" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="breathing-circle">
                <div className="circle-content">
                    <span style={{ fontSize: '1.5rem', fontWeight: '600', color: 'white' }}>{phase}</span>
                </div>
            </div>
            <p style={{ marginTop: 'var(--spacing-xl)', color: 'var(--color-text-secondary)' }}>
                Follow the circle. Breathe gently.
            </p>
            <style>{`
        .breathing-circle {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: #A3BFFA; /* Soft Blue */
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: breathe 12s infinite ease-in-out;
          box-shadow: 0 0 40px rgba(163, 191, 250, 0.4);
        }
        
        .circle-content {
          z-index: 2;
        }

        @keyframes breathe {
          0%, 100% { transform: scale(0.8); background-color: #A3BFFA; } /* Start/End Exhale */
          40% { transform: scale(1.2); background-color: #667EEA; } /* End Inhale */
          50% { transform: scale(1.2); background-color: #667EEA; } /* Hold */
          90% { transform: scale(0.8); background-color: #A3BFFA; } /* End Exhale */
        }
      `}</style>
            {/* 
        JS Logic for text update to sync with CSS:
        0-4.8s: Inhale (12s * 0.4)
        4.8-6s: Hold (12s * 0.1)
        6-10.8s: Exhale (12s * 0.4)
        10.8-12s: Hold (optional)
        
        This matches the keyframes roughly.
      */}
            <BreathingTextUpdater setPhase={setPhase} />
        </div>
    );
};

const BreathingTextUpdater = ({ setPhase }) => {
    useEffect(() => {
        const cycle = 12000;
        const update = () => {
            setPhase('Inhale');
            setTimeout(() => setPhase('Hold'), 4800);
            setTimeout(() => setPhase('Exhale'), 6000);
            setTimeout(() => setPhase('Hold'), 10800);
        };

        update();
        const interval = setInterval(update, cycle);
        return () => clearInterval(interval);
    }, [setPhase]);
    return null;
};

export default BreathingExercise;
