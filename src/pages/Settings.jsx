import React from 'react';
import Navbar from '../components/Navbar';
import { useUser } from '../context/UserContext';
import { Volume2, VolumeX, Moon, Palette } from 'lucide-react';
import { themes } from '../utils/themes';
import { cn } from '../utils/cn';

const Settings = () => {
    const { user, updateSettings } = useUser();

    return (
        <div className="min-h-screen bg-neon-bg text-white pb-20">
            <Navbar />
            <div className="pt-24 px-4 max-w-2xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
                        Settings
                    </h1>
                    <p className="text-gray-400">Customize your experience.</p>
                </header>

                <div className="bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 space-y-8">

                    {/* Sound Setting */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-neon-blue/10 rounded-lg text-neon-blue">
                                {user.soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Sound Effects</h3>
                                <p className="text-gray-500 text-sm">Play sounds when typing.</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={user.soundEnabled}
                                onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
                            />
                            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-blue"></div>
                        </label>
                    </div>

                    <div className="h-px bg-gray-800" />

                    {/* Theme Setting */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-neon-purple/10 rounded-lg text-neon-purple">
                                <Palette size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Theme</h3>
                                <p className="text-gray-500 text-sm">Choose your visual style.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {themes.map((theme) => (
                                <button
                                    key={theme.id}
                                    onClick={() => updateSettings({ theme: theme.id })}
                                    className={cn(
                                        "px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left",
                                        user.theme === theme.id
                                            ? "border-neon-purple bg-neon-purple/10 text-white shadow-[0_0_10px_rgba(189,0,255,0.2)]"
                                            : "border-gray-800 bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                                    )}
                                >
                                    {theme.name}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Settings;
