import React from 'react';
import Navbar from '../components/Navbar';
import { useUser } from '../context/UserContext';
import { Award, TrendingUp, Zap } from 'lucide-react';

const Leaderboard = () => {
    const { history } = useUser();

    // Get top 10 scores
    const topScores = [...history]
        .sort((a, b) => b.wpm - a.wpm)
        .slice(0, 10);

    return (
        <div className="min-h-screen bg-neon-bg text-white pb-20">
            <Navbar />
            <div className="pt-24 px-4 max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent mb-2 flex items-center justify-center gap-3">
                        <Award className="text-neon-green" size={40} />
                        Hall of Fame
                    </h1>
                    <p className="text-gray-400">Your top performing sessions.</p>
                </header>

                {topScores.length === 0 ? (
                    <div className="text-center p-12 text-gray-500 bg-gray-900/30 rounded-xl border border-dashed border-gray-800">
                        <p>No records yet. Go type something fast!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {topScores.map((score, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-6 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-neon-cyan/50 hover:bg-gray-800/80 transition-all group"
                            >
                                <div className="flex items-center gap-6">
                                    <div className={`text-4xl font-black italic opacity-30 w-16 text-right group-hover:opacity-80 group-hover:scale-110 transition-all ${index === 0 ? 'text-neon-green' : index === 1 ? 'text-neon-cyan' : index === 2 ? 'text-neon-purple' : 'text-gray-600'
                                        }`}>
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <div className="text-gray-400 text-sm mb-1">{new Date(score.date).toLocaleDateString()}</div>
                                        <div className="text-xs text-gray-500 font-mono bg-gray-950 px-2 py-1 rounded inline-block">{score.mode}</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 text-right">
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase flex items-center justify-end gap-1">
                                            <Zap size={12} /> Accuracy
                                        </div>
                                        <div className="text-xl font-mono font-bold text-gray-300">{score.accuracy}%</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase flex items-center justify-end gap-1">
                                            <TrendingUp size={12} /> WPM
                                        </div>
                                        <div className="text-4xl font-black font-mono text-neon-green drop-shadow-[0_0_10px_rgba(0,255,159,0.3)]">
                                            {score.wpm}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Leaderboard;
