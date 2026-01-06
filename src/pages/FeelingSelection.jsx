import React from 'react';
import { Cloud, Zap, Brain, BatteryLow, Gamepad2 } from 'lucide-react';

const options = [
    { id: 'overthinking', label: "I'm overthinking", icon: Brain, color: '#EBF8FF', view: 'JOURNAL' },
    { id: 'anxious', label: "I feel anxious", icon: Cloud, color: '#F0FFF4', view: 'BREATHE' },
    { id: 'stressed', label: "I feel stressed", icon: Zap, color: '#FFFAF0', view: 'DISTRACT' },
    { id: 'exhausted', label: "I feel mentally exhausted", icon: BatteryLow, color: '#FAF5FF', view: 'BREATHE' },
    { id: 'distraction', label: "I just want distraction", icon: Gamepad2, color: '#F7FAFC', view: 'DISTRACT' },
    { id: 'reminder', label: "I want a reminder to pause", icon: Cloud, color: '#E6FFFA', view: 'REMINDER' },
];

const FeelingSelection = ({ onSelect }) => {
    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-2xl)', paddingBottom: 'var(--spacing-2xl)' }}>
            <header className="text-center fade-in" style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-sm)' }}>How are you feeling right now?</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>Select what resonates with you.</p>
            </header>

            <div className="grid fade-in delay-1" style={styles.grid}>
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        className="card"
                        style={{ ...styles.card, backgroundColor: opt.color }}
                        onClick={() => onSelect(opt.view)}
                    >
                        <opt.icon size={32} style={{ marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-primary)' }} />
                        <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>{opt.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: 'var(--spacing-md)',
        width: '100%',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'var(--spacing-lg)',
        border: '1px solid rgba(0,0,0,0.02)',
        height: '100%',
        justifyContent: 'center',
    }
};

export default FeelingSelection;
