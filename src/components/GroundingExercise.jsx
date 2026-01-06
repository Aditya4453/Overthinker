import React, { useState } from 'react';
import { Eye, Hand, Ear, Coffee, Smile } from 'lucide-react';

const steps = [
    { count: 5, text: "Describe 5 things you can see", icon: Eye, color: 'var(--color-card-journal)' },
    { count: 4, text: "Touch 4 things around you", icon: Hand, color: 'var(--color-card-calm)' },
    { count: 3, text: "Name 3 sounds you hear", icon: Ear, color: 'var(--color-card-positive)' },
    { count: 2, text: "Smell 2 things (or imagine)", icon: Coffee, color: 'var(--color-card-help)' },
    { count: 1, text: "Taste 1 thing (or say something kind)", icon: Smile, color: 'var(--color-card-reminder)' },
];

const GroundingExercise = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onComplete();
        }
    };

    const step = steps[currentStep];
    const Icon = step.icon;

    return (
        <div className="card fade-in" style={{ textAlign: 'center', transition: 'all 0.3s ease', maxWidth: '400px', margin: '0 auto' }}>
            <div style={{ padding: 'var(--spacing-lg)' }}>
                <div style={{
                    background: step.color,
                    width: 80, height: 80,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto var(--spacing-lg)'
                }}>
                    <Icon size={40} color="var(--color-text-primary)" />
                </div>

                <h3 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-primary)' }}>
                    {step.count}
                </h3>
                <p style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-xl)', minHeight: '3em' }}>
                    {step.text}
                </p>

                <button className="btn-primary" onClick={handleNext}>
                    {currentStep === steps.length - 1 ? "I'm Done" : "Next"}
                </button>
            </div>

            <div style={{ marginTop: 'var(--spacing-md)', display: 'flex', justifyContent: 'center', gap: 4 }}>
                {steps.map((_, i) => (
                    <div key={i} style={{
                        width: 8, height: 8,
                        borderRadius: '50%',
                        background: i === currentStep ? 'var(--color-primary)' : '#E2E8F0',
                        transition: 'background 0.3s'
                    }} />
                ))}
            </div>
        </div>
    );
};

export default GroundingExercise;
