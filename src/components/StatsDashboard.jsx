import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useUser } from '../context/UserContext';

const StatsDashboard = () => {
    const { history, user } = useUser();

    // Prepare data for chart (reverse logic for chronological order if history is new timestamps first)
    // Assuming history is [newest, ..., oldest]
    const chartData = [...history].reverse().map((entry, index) => ({
        name: index + 1,
        wpm: entry.wpm,
        accuracy: entry.accuracy,
        date: new Date(entry.date).toLocaleDateString()
    }));

    if (history.length === 0) {
        return (
            <div className="text-center p-12 text-gray-500">
                <p>No tests taken yet. Start typing to see your stats!</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-5xl mx-auto space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-6 rounded-xl bg-gray-900/50 border border-gray-800">
                    <h3 className="text-gray-400 text-sm uppercase">Tests Taken</h3>
                    <p className="text-4xl font-bold text-white">{user.totalTests}</p>
                </div>
                <div className="p-6 rounded-xl bg-gray-900/50 border border-gray-800">
                    <h3 className="text-gray-400 text-sm uppercase">Best WPM</h3>
                    <p className="text-4xl font-bold text-neon-green drop-shadow-[0_0_5px_rgba(0,255,159,0.5)]">{user.bestWpm}</p>
                </div>
                <div className="p-6 rounded-xl bg-gray-900/50 border border-gray-800">
                    <h3 className="text-gray-400 text-sm uppercase">Avg. Accuracy</h3>
                    <p className="text-4xl font-bold text-neon-purple drop-shadow-[0_0_5px_rgba(189,0,255,0.5)]">
                        {Math.round(history.reduce((acc, curr) => acc + curr.accuracy, 0) / history.length)}%
                    </p>
                </div>
            </div>

            {/* WPM Chart */}
            <div className="p-6 rounded-xl bg-gray-900/50 border border-gray-800 h-[400px]">
                <h3 className="text-xl font-bold mb-4 text-neon-blue">WPM Progress</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0b0f1a', borderColor: '#333' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="wpm"
                            stroke="#00f3ff"
                            strokeWidth={3}
                            dot={{ fill: '#00f3ff', r: 4 }}
                            activeDot={{ r: 8, fill: '#fff' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* History Table */}
            <div className="overflow-hidden rounded-xl bg-gray-900/50 border border-gray-800">
                <table className="w-full text-left">
                    <thead className="bg-gray-800/50">
                        <tr>
                            <th className="p-4 text-gray-400 font-medium">Date</th>
                            <th className="p-4 text-gray-400 font-medium">WPM</th>
                            <th className="p-4 text-gray-400 font-medium">Accuracy</th>
                            <th className="p-4 text-gray-400 font-medium">Mode</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {history.slice(0, 10).map((entry, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 text-gray-300">{new Date(entry.date).toLocaleString()}</td>
                                <td className="p-4 font-bold text-neon-green">{entry.wpm}</td>
                                <td className="p-4 font-bold text-neon-purple">{entry.accuracy}%</td>
                                <td className="p-4 text-gray-400">{entry.mode}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StatsDashboard;
