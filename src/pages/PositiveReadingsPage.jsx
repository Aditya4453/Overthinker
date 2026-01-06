import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, RefreshCw, Heart } from 'lucide-react';

const messages = [
    "You don’t need to have everything figured out today.",
    "Your feelings are valid, even the heavy ones.",
    "This moment is just a moment. It will pass.",
    "You are doing the best you can, and that is enough.",
    "Be gentle with yourself. You are growing.",
    "It’s okay to rest. The world will wait.",
    "You are safe here. Take a deep breath.",
    "Your worth is not measured by your productivity.",
    "One step at a time.",
    "You have survived 100% of your bad days so far."
];

const PositiveReadingsPage = () => {
    const navigate = useNavigate();
    const [index, setIndex] = useState(Math.floor(Math.random() * messages.length));

    const nextMessage = () => {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * messages.length);
        } while (newIndex === index);
        setIndex(newIndex);
    };

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-lg)' }}>
            <button onClick={() => navigate('/home')} className="btn-ghost" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center' }}>
                <ArrowLeft size={16} style={{ marginRight: 4 }} /> Back
            </button>

            <div className="flex-center flex-col fade-in" style={{ flex: 1, textAlign: 'center', padding: '0 var(--spacing-md)' }}>
                <div style={{ marginBottom: 'var(--spacing-lg)', color: '#ECC94B' }}>
                    <Sun size={48} />
                </div>

                <div className="card" style={{ padding: 'var(--spacing-xl)', maxWidth: '500px', width: '100%' }}>
                    <p style={{ fontSize: '1.4rem', lineHeight: '1.6', color: 'var(--color-text-primary)' }}>
                        "{messages[index]}"
                    </p>
                </div>

                <div style={{ marginTop: 'var(--spacing-xl)', display: 'flex', gap: 'var(--spacing-md)' }}>
                    <button className="btn-primary" onClick={nextMessage} style={{ display: 'flex', alignItems: 'center' }}>
                        Next Message <ArrowRightIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

const ArrowRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

export default PositiveReadingsPage;
