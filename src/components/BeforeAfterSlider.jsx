import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const BeforeAfterSlider = ({ beforeImage, afterImage, height = "600px" }) => {
    const [position, setPosition] = useState(50);
    const containerRef = useRef(null);

    const handleMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX || (e.touches && e.touches[0].clientX);
        const relativeX = ((x - rect.left) / rect.width) * 100;
        setPosition(Math.min(Math.max(relativeX, 0), 100));
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl border border-stone-100"
            style={{ height }}
            onMouseMove={handleMove}
            onTouchMove={handleMove}
        >
            {/* After Image (Bottom Layer) */}
            <img
                src={afterImage}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Before Image (Top Layer) */}
            <div
                className="absolute inset-0 w-full h-full overflow-hidden border-r-2 border-white/80 shadow-[10px_0_30px_-10px_rgba(0,0,0,0.3)]"
                style={{ width: `${position}%` }}
            >
                <img
                    src={beforeImage}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: `${100 / (position / 100)}vw`, maxWidth: 'none' }}
                />
                {/* Label Before */}
                <div className="absolute top-6 left-6 bg-black/20 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                    施術前
                </div>
            </div>

            {/* Label After */}
            <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md text-[#8B5E3C] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                施術後 ✨
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white flex items-center justify-center -translate-x-1/2 z-10"
                style={{ left: `${position}%` }}
            >
                <div className="w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center -space-x-1">
                    <div className="w-1 h-3 bg-[#D6C0B3] rounded-full" />
                    <div className="w-1 h-3 bg-[#D6C0B3] rounded-full mx-1" />
                    <div className="w-1 h-3 bg-[#D6C0B3] rounded-full" />
                </div>
            </div>
        </div>
    );
};

export default BeforeAfterSlider;
