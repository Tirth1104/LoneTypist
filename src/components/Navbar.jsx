import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';
import { Keyboard, BarChart2, Award, Settings } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Type', path: '/', icon: Keyboard },
        { name: 'Dashboard', path: '/dashboard', icon: BarChart2 },
        { name: 'Leaderboard', path: '/leaderboard', icon: Award },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <nav className="w-full p-4 flex justify-center z-50 mb-8">
            <div className="flex items-center gap-2 p-2 bg-gray-900/80 backdrop-blur-md rounded-full border border-gray-800 shadow-xl">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300",
                                isActive
                                    ? "bg-neon-blue/20 text-neon-blue shadow-[0_0_10px_rgba(0,170,255,0.3)]"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <Icon size={18} />
                            <span className={cn("text-sm font-medium", !isActive && "hidden md:inline")}>
                                {item.name}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default Navbar;
