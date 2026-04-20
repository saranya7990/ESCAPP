import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Ticket, CheckSquare, FileText, Menu, X, Users, LogOut } from 'lucide-react';

export default function Layout() {
    const { user, logout } = useAuth();
    const location = useLocation();

    if (!user) return <Navigate to="/login" replace />;

    const navItems = [
        { path: '/', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/tickets', label: 'Ticketing', icon: Ticket },
        { path: '/approvals', label: 'Approvals', icon: CheckSquare },
        { path: '/documents', label: 'Documents', icon: FileText },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation */}
            <nav className="bg-brand text-white shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <span className="font-bold text-xl tracking-wider">ESC PORTAL</span>
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors duration-200 ${
                                                isActive ? 'bg-brand-dark text-white' : 'text-brand-light hover:bg-brand-dark hover:text-white'
                                            }`}
                                        >
                                            <Icon size={18} />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="hidden md:flex items-center gap-4">
                            <div className="text-sm">
                                <span className="block text-gray-200">{user.name}</span>
                                <span className="block text-xs font-bold text-brand-light">{user.role}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 bg-brand-dark rounded hover:bg-red-800 transition-colors"
                                title="Logout"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
        </div>
    );
}
