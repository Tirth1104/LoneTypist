import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useLocalStorage('lonetypist_user', {
        name: 'Guest',
        bestWpm: 0,
        totalTests: 0,
        theme: 'neon', // 'neon' | 'cyberpunk' | 'matrix'
        soundEnabled: true,
    });

    const [history, setHistory] = useLocalStorage('lonetypist_history', []);

    // Apply theme effect
    React.useEffect(() => {
        document.documentElement.setAttribute('data-theme', user.theme);
    }, [user.theme]);

    const saveResult = (result) => {
        // result: { wpm, accuracy, date, mode }
        const newHistory = [result, ...history].slice(0, 100); // Keep last 100
        setHistory(newHistory);

        // Update best stats
        if (result.wpm > user.bestWpm) {
            setUser((prev) => ({ ...prev, bestWpm: result.wpm }));
        }

        setUser((prev) => ({ ...prev, totalTests: prev.totalTests + 1 }));
    };

    const updateSettings = (settings) => {
        setUser((prev) => ({ ...prev, ...settings }));
    };

    return (
        <UserContext.Provider value={{ user, history, saveResult, updateSettings }}>
            {children}
        </UserContext.Provider>
    );
};
