import React, { useRef, useEffect } from 'react';
import { cn } from '../utils/cn'; // Assuming cn utility exists or I should create it. use clsx and tailwind-merge manually if needed.



const TypingArea = ({ text, userInput, className, onType, phase }) => {
    const inputRef = useRef(null);

    // Focus input on mount and when phase starts
    useEffect(() => {
        if (phase === 'start' || phase === 'typing') {
            inputRef.current?.focus();
        }
    }, [phase]);

    // Keep focus
    const handleContainerClick = () => {
        inputRef.current?.focus();
    };

    return (
        <div
            className={cn("relative w-full max-w-4xl mx-auto p-8 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-800 shadow-2xl transition-all", className)}
            onClick={handleContainerClick}
        >
            {/* Hidden Input for capturing typing */}
            <input
                ref={inputRef}
                type="text"
                className="absolute inset-0 opacity-0 cursor-default"
                value={userInput}
                onChange={(e) => onType(e.target.value)}
                disabled={phase === 'finished'}
                autoFocus
            />

            {/* Text Display */}
            <div className="font-mono text-2xl md:text-3xl leading-relaxed tracking-wide text-gray-500 select-none break-all whitespace-pre-wrap">
                {text.split('').map((char, index) => {
                    let state = 'pending';
                    const typedChar = userInput[index];

                    if (typedChar != null) {
                        state = typedChar === char ? 'correct' : 'incorrect';
                    }

                    // Current cursor position
                    const isCursor = index === userInput.length;

                    return (
                        <span
                            key={index}
                            className={cn(
                                "relative transition-colors duration-100",
                                state === 'correct' && "text-white glow-white",
                                state === 'incorrect' && "text-neon-red glow-red bg-red-900/20",
                                isCursor && "border-b-2 border-neon-cyan animate-pulse"
                            )}
                        >
                            {char}
                        </span>
                    );
                })}
            </div>

            {/* Overlay for start/finish */}
            {phase === 'finished' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl">
                    <div className="text-xl text-white font-bold">Test Finished!</div>
                </div>
            )}
        </div>
    );
};

export default TypingArea;
