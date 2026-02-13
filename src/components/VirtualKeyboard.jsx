import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

const KEYBOARD_ROWS = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
    ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
    ['Space']
];

const VirtualKeyboard = ({ nextChar }) => {
    const [activeKey, setActiveKey] = useState(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            setActiveKey(e.key);
            setTimeout(() => setActiveKey(null), 150);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const getKeyWidth = (key) => {
        switch (key) {
            case 'Backspace': return 'w-20';
            case 'Tab': return 'w-20';
            case 'CapsLock': return 'w-24';
            case 'Enter': return 'w-24';
            case 'Shift': return 'w-28';
            case 'Space': return 'w-64';
            default: return 'w-10'; // decreased from w-12 for better fit
        }
    };

    const isKeyActive = (key, nextChar) => {
        if (!nextChar) return false;
        if (key === 'Space' && nextChar === ' ') return true;
        return key.toLowerCase() === nextChar.toLowerCase();
    };

    return (
        <div className="flex flex-col gap-2 p-6 bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-800 shadow-2xl w-fit mx-auto mt-8 select-none">
            {KEYBOARD_ROWS.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center gap-1.5">
                    {row.map((key, keyIndex) => {
                        const isNext = isKeyActive(key, nextChar);
                        const isPressed = activeKey === key || (key === 'Space' && activeKey === ' ');

                        return (
                            <div
                                key={`${rowIndex}-${keyIndex}`}
                                className={cn(
                                    "h-12 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-100 border-b-4 active:border-b-0 active:translate-y-1",
                                    getKeyWidth(key),
                                    isNext ? "bg-neon-blue/20 text-neon-blue border-neon-blue shadow-[0_0_15px_rgba(0,170,255,0.5)]" : "bg-gray-800 text-gray-400 border-gray-950",
                                    isPressed && "bg-neon-purple text-white border-neon-purple shadow-[0_0_15px_rgba(189,0,255,0.5)] scale-95"
                                )}
                            >
                                {key === 'Space' ? ' ' : key}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

export default VirtualKeyboard;
