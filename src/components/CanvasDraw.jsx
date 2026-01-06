import React, { useRef, useEffect, useState } from 'react';

const CanvasDraw = () => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Fit to container
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;

        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#667EEA'; // Primary color
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
    }, []);

    const getPos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDraw = (e) => {
        setIsDrawing(true);
        const ctx = canvasRef.current.getContext('2d');
        const { x, y } = getPos(e);
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        e.preventDefault(); // Prevent scrolling on touch
        const ctx = canvasRef.current.getContext('2d');
        const { x, y } = getPos(e);
        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const stopDraw = () => {
        setIsDrawing(false);
    };

    const clear = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    return (
        <div style={{ width: '100%', maxWidth: '400px' }}>
            <div style={{ position: 'relative', border: '2px dashed #CBD5E0', borderRadius: 'var(--radius-md)', background: 'white', overflow: 'hidden' }}>
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: '300px', display: 'block', cursor: 'crosshair', touchAction: 'none' }}
                    onMouseDown={startDraw}
                    onMouseMove={draw}
                    onMouseUp={stopDraw}
                    onMouseLeave={stopDraw}
                    onTouchStart={startDraw}
                    onTouchMove={draw}
                    onTouchEnd={stopDraw}
                />
                <div style={{ position: 'absolute', bottom: 10, right: 10, pointerEvents: 'none', fontSize: '0.8rem', color: '#CBD5E0' }}>
                    Draw here
                </div>
            </div>
            <button className="btn-ghost" onClick={clear} style={{ marginTop: 'var(--spacing-sm)', width: '100%' }}>
                Clear Canvas
            </button>
        </div>
    );
};

export default CanvasDraw;
