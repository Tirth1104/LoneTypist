import { useState, useEffect, useCallback, useRef } from 'react';
import { calculateWPM, calculateAccuracy, generateText } from '../utils/typingUtils';
import { playKeyClick, playErrorSound } from '../utils/soundEngine';

const useTypingEngine = (mode = 'time', config = 30, soundEnabled = true) => {
    const [timer, setTimer] = useState(mode === 'time' ? config : 0);
    const [phase, setPhase] = useState('start'); // start, typing, finished
    const [text, setText] = useState('');
    const [userInput, setUserInput] = useState('');
    const [metrics, setMetrics] = useState({ wpm: 0, accuracy: 100, correctChars: 0, incorrectChars: 0 });

    const startTimeRef = useRef(null);
    const timerRef = useRef(null);

    // Initialize text on mount or reset
    const resetTest = useCallback(() => {
        // Clear existing timer immediately
        if (timerRef.current) clearInterval(timerRef.current);
        startTimeRef.current = null;

        // For time mode, ensure enough words (e.g., 100). For words mode, match config.
        const wordCount = mode === 'words' ? config : 100;
        setText(generateText('easy', wordCount));
        setUserInput('');
        setTimer(mode === 'time' ? config : 0);
        setPhase('start');
        setMetrics({ wpm: 0, accuracy: 100, correctChars: 0, incorrectChars: 0 });
    }, [mode, config]);

    useEffect(() => {
        resetTest();
    }, [resetTest]);

    // Timer logic
    const startTimer = useCallback(() => {
        console.log(`Starting timer for mode: ${mode}, config: ${config}`);
        startTimeRef.current = Date.now();
        timerRef.current = setInterval(() => {
            const now = Date.now();
            // Calculate elapsed time in seconds
            const elapsed = Math.floor((now - startTimeRef.current) / 1000);

            if (mode === 'time') {
                const remaining = config - elapsed;
                if (remaining <= 0) {
                    setTimer(0);
                    setPhase('finished');
                    clearInterval(timerRef.current);
                } else {
                    setTimer(remaining);
                }
            } else {
                // Words mode: count up
                setTimer(elapsed);
            }
        }, 1000);
    }, [mode, config]);

    useEffect(() => {
        if (phase === 'finished' && timerRef.current) {
            clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [phase]);

    // Handle typing input
    const handleTyping = useCallback((input) => {
        if (phase === 'finished') return;

        if (phase === 'start') {
            setPhase('typing');
            startTimer();
        }

        // Prevent typing beyond text length
        if (input.length > text.length) return;

        // Sound Logic
        if (soundEnabled && input.length > userInput.length) {
            const charIndex = input.length - 1;
            const char = input[charIndex];
            const targetChar = text[charIndex];

            if (char === targetChar) {
                playKeyClick();
            } else {
                playErrorSound();
            }
        }

        setUserInput(input);

        // Check for completion in Words mode
        if (mode === 'words' && input.length === text.length) {
            setPhase('finished');
            clearInterval(timerRef.current);
        }

        // Calculate metrics locally
        let correct = 0;
        let incorrect = 0;
        const inputChars = input.split('');
        const textChars = text.split('');

        inputChars.forEach((char, index) => {
            if (char === textChars[index]) {
                correct++;
            } else {
                incorrect++;
            }
        });

        // Use precise time elapsed for WPM
        const timeNow = Date.now();
        const start = startTimeRef.current || timeNow;
        const timeElapsedSeconds = (timeNow - start) / 1000;

        // Avoid division by zero and extremely high WPM at start
        const effectiveTime = Math.max(1, timeElapsedSeconds);

        const wpm = calculateWPM(correct, effectiveTime);
        const accuracy = calculateAccuracy(correct, input.length);

        setMetrics({
            wpm,
            accuracy,
            correctChars: correct,
            incorrectChars: incorrect
        });

    }, [phase, text, userInput, soundEnabled, startTimer, mode]);

    return {
        text,
        userInput,
        timer,
        phase,
        metrics,
        handleTyping,
        resetTest
    };
};

export default useTypingEngine;
