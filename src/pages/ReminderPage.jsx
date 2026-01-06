import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Clock, CheckCircle } from 'lucide-react';

const ReminderPage = () => {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(Notification.permission);
    const [scheduled, setScheduled] = useState(null);

    const requestPermission = async () => {
        const perm = await Notification.requestPermission();
        setPermission(perm);
    };

    const scheduleReminder = (minutes) => {
        if (permission !== 'granted') {
            requestPermission();
            return;
        }

        const ms = minutes * 60 * 1000;
        setTimeout(() => {
            new Notification("Serene Mind Check-in", {
                body: "Pause. Breathe. You’re safe.",
                icon: '/vite.svg' // default icon
            });
        }, ms);

        setScheduled(minutes);
    };

    return (
        <div className="container" style={{ paddingTop: 'var(--spacing-xl)', textAlign: 'center' }}>
            <div className="fade-in">
                <Bell size={48} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-lg)' }} />

                <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Set a Gentle Reminder</h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                    We can nudge you to take a breath later.
                </p>

                {permission !== 'granted' && (
                    <button className="btn-primary" onClick={requestPermission} style={{ marginBottom: 'var(--spacing-lg)' }}>
                        Enable Notifications
                    </button>
                )}

                {scheduled ? (
                    <div className="card" style={{ backgroundColor: '#F0FFF4', border: '1px solid #C6F6D5' }}>
                        <CheckCircle size={32} color="var(--color-success)" style={{ marginBottom: 'var(--spacing-sm)' }} />
                        <h3>Reminder set!</h3>
                        <p>We'll nudge you in {scheduled} minutes.</p>
                        <p style={{ fontSize: '0.8rem', marginTop: 'var(--spacing-sm)', opacity: 0.7 }}>
                            (Please keep this tab open)
                        </p>
                        <button className="btn-ghost" onClick={() => setScheduled(null)} style={{ marginTop: 'var(--spacing-md)' }}>
                            Cancel
                        </button>
                    </div>
                ) : (
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
                        {[15, 30, 60].map(m => (
                            <button
                                key={m}
                                className="card"
                                onClick={() => scheduleReminder(m)}
                                style={{ cursor: permission === 'granted' ? 'pointer' : 'not-allowed', opacity: permission === 'granted' ? 1 : 0.5 }}
                                disabled={permission !== 'granted'}
                            >
                                <Clock size={24} style={{ marginBottom: 'var(--spacing-sm)' }} />
                                <div>{m} min</div>
                            </button>
                        ))}
                    </div>
                )}

                <button className="btn-ghost" onClick={() => navigate('/home')} style={{ marginTop: 'var(--spacing-xl)' }}>
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default ReminderPage;
