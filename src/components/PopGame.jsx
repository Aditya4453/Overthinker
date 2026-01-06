import React, { useState } from 'react';

const PopGame = () => {
    const [bubbles, setBubbles] = useState(Array(12).fill(false)); // false = active, true = popped

    const pop = (index) => {
        const newBubbles = [...bubbles];
        newBubbles[index] = !newBubbles[index]; // toggle
        setBubbles(newBubbles);
        // Optional: play sound
    };

    const allPopped = bubbles.every(b => b);

    return (
        <div className="fade-in" style={{ textAlign: 'center' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 'var(--spacing-md)',
                maxWidth: '300px',
                margin: '0 auto'
            }}>
                {bubbles.map((popped, i) => (
                    <button
                        key={i}
                        onClick={() => pop(i)}
                        style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            background: popped ? '#EDF2F7' : 'var(--color-primary)',
                            boxShadow: popped ? 'inset 2px 2px 5px rgba(0,0,0,0.1)' : 'var(--shadow-soft)',
                            transform: popped ? 'scale(0.95)' : 'scale(1)',
                            transition: 'all 0.2s',
                        }}
                    />
                ))}
            </div>
            <button
                className="btn-ghost"
                onClick={() => setBubbles(Array(12).fill(false))}
                style={{ marginTop: 'var(--spacing-xl)' }}
            >
                Reset Board
            </button>
        </div>
    );
};

export default PopGame;
