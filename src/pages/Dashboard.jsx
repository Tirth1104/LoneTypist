import React from 'react';
import Navbar from '../components/Navbar';
import StatsDashboard from '../components/StatsDashboard';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-neon-bg text-white pb-20">
            <Navbar />
            <div className="pt-24 px-4">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">
                        Your Progress
                    </h1>
                    <p className="text-gray-400">Track your typing mastery over time.</p>
                </header>
                <StatsDashboard />
            </div>
        </div>
    );
};

export default Dashboard;
