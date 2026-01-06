import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, Check, Flame } from 'lucide-react';

const ThoughtJournalPage = () => {
    const navigate = useNavigate();
    const [text, setText] = useState('');
    const [saved, setSaved] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleted, setDeleted] = useState(false);

    useEffect(() => {
        const savedText = localStorage.getItem('serene_journal_draft');
        if (savedText) setText(savedText);
    }, []);

    const handleSave = () => {
        localStorage.setItem('serene_journal_draft', text);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const confirmDelete = () => {
        localStorage.removeItem('serene_journal_draft');
        setText('');
        setShowDeleteModal(false);
        setDeleted(true);
    };

    if (deleted) {
        return (
            <div className="container flex-center flex-col fade-in" style={{ textAlign: 'center' }}>
                <div style={{ color: '#E53E3E', marginBottom: 'var(--spacing-lg)' }}>
                    <Flame size={48} />
                </div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-md)' }}>Gone.</h2>
                <p style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-xl)', maxWidth: '400px' }}>
                    You did the right thing by letting go. These thoughts don't define you.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                    Would you like to take a breath now?
                </p>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                    <button className="btn-primary" onClick={() => window.location.reload()}>New Entry</button>
                    <button className="btn-ghost" onClick={() => navigate('/home')}>Return Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-lg)' }}>
            <button onClick={() => navigate('/home')} className="btn-ghost" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center' }}>
                <ArrowLeft size={16} style={{ marginRight: 4 }} /> Back
            </button>

            <header className="fade-in" style={{ margin: 'var(--spacing-md) 0' }}>
                <h2 style={{ fontSize: '1.8rem', color: 'var(--color-primary)' }}>Write & Release.</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>Write everything that’s bothering you. No one is judging.</p>
            </header>

            <div className="fade-in delay-1" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="I am feeling..."
                    style={{
                        flex: 1,
                        width: '100%',
                        padding: 'var(--spacing-md)',
                        borderRadius: 'var(--radius-lg)',
                        border: '2px solid transparent',
                        backgroundColor: 'white',
                        boxShadow: 'var(--shadow-soft)',
                        fontFamily: 'inherit',
                        fontSize: '1.1rem',
                        resize: 'none',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'transparent'}
                />

                <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-lg)', justifyContent: 'flex-end' }}>
                    <button
                        className="btn-ghost"
                        onClick={() => setShowDeleteModal(true)}
                        style={{ color: '#E53E3E', display: 'flex', alignItems: 'center' }}
                        disabled={!text}
                    >
                        <Trash2 size={18} style={{ marginRight: 6 }} /> Delete these thoughts
                    </button>

                    <button
                        className="btn-primary"
                        onClick={handleSave}
                        disabled={!text}
                        style={{ display: 'flex', alignItems: 'center', backgroundColor: saved ? 'var(--color-success)' : '' }}
                    >
                        {saved ? <Check size={18} /> : <Save size={18} style={{ marginRight: 6 }} />}
                        {saved ? ' Saved' : ' Save privately'}
                    </button>
                </div>
            </div>

            {showDeleteModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div className="card fade-in" style={{ maxWidth: '90%', width: '300px', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Let it go?</h3>
                        <p style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-text-secondary)' }}>
                            Are you sure you want to delete these thoughts permanently?
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                            <button
                                className="btn-primary"
                                style={{ backgroundColor: '#E53E3E', width: '100%' }}
                                onClick={confirmDelete}
                            >
                                Yes, delete them
                            </button>
                            <button
                                className="btn-ghost"
                                onClick={() => setShowDeleteModal(false)}
                            >
                                Not yet
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThoughtJournalPage;
