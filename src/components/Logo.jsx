import React from 'react';

const Logo = () => {
    return (
        <div className="flex flex-col items-center gap-2 mb-2">
            <div className="relative w-16 h-16 flex items-center justify-center">
                {/* Triangle Background */}
                <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                >
                    <defs>
                        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0ea5e9" /> {/* Cyan-500 */}
                            <stop offset="100%" stopColor="#a855f7" /> {/* Purple-500 */}
                        </linearGradient>
                    </defs>
                    <path
                        d="M 10 10 L 90 10 L 50 90 Z"
                        fill="url(#logoGradient)"
                        strokeLinejoin="round"
                        strokeWidth="8"
                        stroke="url(#logoGradient)"
                        className="rounded-xl"
                    />
                </svg>

                {/* Lightning Bolt */}
                <div className="absolute inset-0 flex items-center justify-center pb-1">
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
                        stroke="none"
                    >
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                </div>
            </div>

            {/* Text Branding */}
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent tracking-wider">
                LONE TYPIST
            </h1>
            <p className="text-gray-500 text-xs tracking-[0.2em] uppercase">Master your keystrokes</p>
        </div>
    );
};

export default Logo;
