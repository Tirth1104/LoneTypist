import React, { useState, useEffect } from 'react';
import useTypingEngine from '../hooks/useTypingEngine';
import TypingArea from '../components/TypingArea';
import VirtualKeyboard from '../components/VirtualKeyboard';
import { useUser } from '../context/UserContext';
import { cn } from '../utils/cn';
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';

const Home = () => {
    const { user, saveResult } = useUser();

    // Mode state: 'time' or 'words'
    const [testMode, setTestMode] = useState('time');
    // Config state: seconds for time mode, word count for words mode
    const [config, setConfig] = useState(30);

    const switchMode = (mode) => {
        setTestMode(mode);
        setConfig(mode === 'time' ? 30 : 25);
    };

    const { text, userInput, timer, phase, metrics, handleTyping, resetTest } = useTypingEngine(testMode, config, user.soundEnabled);

    // Calculate next char for keyboard
    const nextChar = text.length > userInput.length ? text[userInput.length] : null;

    useEffect(() => {
        if (phase === 'finished') {
            saveResult({
                wpm: metrics.wpm,
                accuracy: metrics.accuracy,
                date: new Date().toISOString(),
                mode: testMode, // Save mode for context
                config: config
            });
        }
    }, [phase, metrics, saveResult, testMode, config]);

    // Update config when mode changes to set sensible defaults
    // Quick Restart with Tab
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                resetTest();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [resetTest]);

    const focusModeClass = phase === 'typing'
        ? "opacity-20 hover:opacity-100 transition-opacity duration-700 ease-in-out filter blur-[1px] hover:blur-0"
        : "opacity-100 transition-all duration-300 ease-in-out";

    return (
        <div className="min-h-screen bg-neon-bg flex flex-col items-center">

            <div className={cn("sticky top-0 z-50 w-full transition-all duration-500", phase === 'typing' ? "-translate-y-4 opacity-0 pointer-events-none" : "translate-y-0 opacity-100")}>
                <Navbar />
            </div>

            <div className="w-full max-w-6xl px-4 pt-4 pb-8 flex flex-col gap-8">

                {/* Header / Stats */}
                <div className={cn("flex flex-col md:flex-row justify-between items-center bg-gray-900/40 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm", focusModeClass)}>
                    <div className="flex flex-col mb-4 md:mb-0">
                        <Logo />
                    </div>

                    <div className="flex gap-8">
                        <div className="text-center">
                            <div className="text-xs text-gray-500 uppercase tracking-widest">
                                {testMode === 'time' ? 'Time' : 'Time Elapsed'}
                            </div>
                            <div className="text-4xl font-mono font-bold text-neon-cyan drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                                {timer}s
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-xs text-gray-500 uppercase tracking-widest">WPM</div>
                            <div className="text-4xl font-mono font-bold text-neon-purple drop-shadow-[0_0_10px_rgba(189,0,255,0.5)]">
                                {metrics.wpm}
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Accuracy</div>
                            <div className={cn("text-4xl font-mono font-bold drop-shadow-[0_0_10px_rgba(0,255,159,0.5)]",
                                metrics.accuracy >= 95 ? "text-neon-green" :
                                    metrics.accuracy >= 80 ? "text-yellow-400" : "text-neon-red"
                            )}>
                                {metrics.accuracy}%
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mode Selection */}
                <div className={cn("flex justify-center gap-4 bg-gray-900/60 p-2 rounded-xl border border-gray-800 w-fit mx-auto backdrop-blur-md", focusModeClass)}>
                    <div className="flex gap-2 border-r border-gray-700 pr-4 mr-2">
                        <button
                            onClick={() => switchMode('time')}
                            className={cn("px-4 py-1 rounded-lg text-sm font-medium transition-all", testMode === 'time' ? "bg-neon-blue text-white shadow-lg shadow-neon-blue/20" : "text-gray-400 hover:text-white")}
                        >
                            Time
                        </button>
                        <button
                            onClick={() => switchMode('words')}
                            className={cn("px-4 py-1 rounded-lg text-sm font-medium transition-all", testMode === 'words' ? "bg-neon-purple text-white shadow-lg shadow-neon-purple/20" : "text-gray-400 hover:text-white")}
                        >
                            Words
                        </button>
                    </div>

                    <div className="flex gap-2">
                        {testMode === 'time' ? (
                            [15, 30, 60, 120].map(val => (
                                <button
                                    key={val}
                                    onClick={() => setConfig(val)}
                                    className={cn("px-3 py-1 rounded-lg text-sm font-mono transition-all", config === val ? "bg-gray-700 text-neon-cyan" : "text-gray-500 hover:text-gray-300")}
                                >
                                    {val}s
                                </button>
                            ))
                        ) : (
                            [10, 25, 50, 100].map(val => (
                                <button
                                    key={val}
                                    onClick={() => setConfig(val)}
                                    className={cn("px-3 py-1 rounded-lg text-sm font-mono transition-all", config === val ? "bg-gray-700 text-neon-purple" : "text-gray-500 hover:text-gray-300")}
                                >
                                    {val}
                                </button>
                            ))
                        )}
                    </div>
                </div>

                {/* Typing Area */}
                <TypingArea
                    text={text}
                    userInput={userInput}
                    onType={handleTyping}
                    phase={phase}
                />

                {/* Keyboard (Hidden on mobile usually, but keeping for now) */}
                <div className={cn("hidden md:block scale-90 origin-top transition-all duration-700", focusModeClass)}>
                    <VirtualKeyboard nextChar={nextChar} />
                </div>

                {/* Restart Button */}
                <div className={cn("flex justify-center flex-col items-center gap-2", focusModeClass)}>
                    <button
                        onClick={resetTest}
                        className="px-8 py-3 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium tracking-wide transition-all border border-gray-700 hover:border-gray-500"
                    >
                        Restart Test
                    </button>
                    <div className="text-gray-600 text-xs font-mono">
                        Press <span className="text-gray-400 border border-gray-700 rounded px-1">Tab</span> to restart
                    </div>
                </div>

            </div>
        </div>
    );
};


export default Home;
