import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PenTool, Wind, Sun, Gamepad2, Bell, HeartHandshake } from 'lucide-react';

// Using CSS variables instead of hardcoded hex codes
const options = [
    { id: 'journal', label: "Write & Release Thoughts", icon: PenTool, color: 'var(--color-card-journal)', path: '/journal' },
    { id: 'calm', label: "Calm Your Mind", icon: Wind, color: 'var(--color-card-calm)', path: '/breathe' },
    { id: 'positive', label: "Read Something Positive", icon: Sun, color: 'var(--color-card-positive)', path: '/read' },
    { id: 'distract', label: "Gentle Distractions", icon: Gamepad2, color: 'var(--color-card-distract)', path: '/distract' },
    { id: 'reminder', label: "Set Reminders", icon: Bell, color: 'var(--color-card-reminder)', path: '/reminders' },
    { id: 'help', label: "Need Help Now", icon: HeartHandshake, color: 'var(--color-card-help)', path: '/emergency' },
];

const SupportHub = () => {
    const navigate = useNavigate();

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-2xl)' }}>
            <header className="text-center fade-in" style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-sm)' }}>Support Hub</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>What do you need right now?</p>
            </header>

            <div className="grid fade-in delay-1" style={styles.grid}>
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        className="card"
                        style={{ ...styles.card, backgroundColor: opt.color }}
                        onClick={() => navigate(opt.path)}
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'var(--spacing-lg)',
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'var(--spacing-xl)', /* Slightly reduced padding */
        border: '1px solid rgba(0,0,0,0.03)',
        height: '100%',
        justifyContent: 'center',
        minHeight: '180px',
        borderRadius: 'var(--radius-lg)', /* Enforce small radius */
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    }
};

export default SupportHub;
