import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
    LayoutDashboard, UserPlus, Search,
    FileText, LogOut, Menu, ShieldAlert, ShieldCheck, User, LogIn,
    ChevronDown, ArrowLeftRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarItem = ({ to, icon: Icon, label, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group relative ${
                isActive ? 'text-blue-700 font-semibold' : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
            }`
        }
    >
        {({ isActive }) => (
            <>
                {isActive && (
                    <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-xl bg-blue-50 border border-blue-200"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                )}
                <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                <span className="relative z-10 text-sm">{label}</span>
                {isActive && <div className="ml-auto relative z-10 w-1.5 h-1.5 bg-blue-500 rounded-full" />}
            </>
        )}
    </NavLink>
);

const Layout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);

    const { user, logout, isAdmin } = useAuth();
    const location = useLocation();

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Role-based navigation items
    const menuItems = isAdmin
        ? [
            { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { to: '/register', icon: UserPlus, label: 'Register Child' },
            { to: '/search', icon: Search, label: 'AI Search' },
            { to: '/reports', icon: FileText, label: 'Reports' },
        ]
        : [
            { to: '/search', icon: Search, label: 'AI Search' },
            { to: '/register', icon: UserPlus, label: 'Register Complaint' },
        ];

    const pageTitle = location.pathname.replace('/', '').replace('-', ' ') || 'Home';

    return (
        <div className="flex h-screen overflow-hidden" style={{ background: '#f0f4ff' }}>
            {/* Mobile overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 lg:hidden bg-slate-900/30 backdrop-blur-sm"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out flex flex-col lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo */}
                <Link to="/" className="p-5 flex items-center gap-3 border-b border-slate-100 hover:opacity-90 transition-opacity">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', boxShadow: '0 4px 12px rgba(59,130,246,0.35)' }}>
                        <ShieldAlert className="text-white w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-base font-black text-slate-800 tracking-tight">MCIS</h1>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-blue-500">AI Identification</p>
                    </div>
                </Link>

                {/* User Role Banner in Sidebar */}
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${isAdmin ? 'bg-blue-600 animate-pulse' : 'bg-emerald-500'}`} />
                    <div className="text-xs">
                        <p className="font-bold text-slate-700">
                            {isAdmin ? 'Admin Mode' : user ? 'Citizen / User Mode' : 'Guest Mode'}
                        </p>
                        <p className="text-[10px] text-slate-400">
                            {isAdmin ? 'All Features Unlocked' : user ? 'Search & Register Only' : 'Login Required'}
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1">
                    {menuItems.map((item, i) => (
                        <motion.div
                            key={item.to}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.07 }}
                        >
                            <SidebarItem {...item} onClick={() => setIsSidebarOpen(false)} />
                        </motion.div>
                    ))}
                </nav>

                {/* Authentication Action */}
                <div className="p-3 border-t border-slate-100">
                    {user ? (
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all text-sm font-medium group"
                        >
                            <LogOut className="w-4 h-4 group-hover:text-red-500 transition-colors" />
                            Sign Out
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-blue-600 bg-blue-50 hover:bg-blue-100 transition-all text-sm font-semibold group"
                        >
                            <LogIn className="w-4 h-4" />
                            Login / Switch Role
                        </Link>
                    )}
                </div>
            </aside>

            {/* Main area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="shrink-0 h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6">
                    <div className="flex items-center gap-3">
                        <button className="p-1.5 lg:hidden text-slate-500 hover:text-blue-600 rounded-lg transition-colors"
                            onClick={() => setIsSidebarOpen(true)}>
                            <Menu className="w-5 h-5" />
                        </button>
                        <div className="hidden lg:flex items-center gap-1.5 text-sm">
                            <span className="text-slate-400">Portal</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-700 capitalize font-semibold">{pageTitle}</span>
                        </div>
                    </div>

                    {/* Interactive Profile Area */}
                    <div className="flex items-center gap-3">
                        {user ? (
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2.5 p-1.5 pl-3 rounded-2xl hover:bg-slate-100/80 transition-all border border-transparent hover:border-slate-200 cursor-pointer group focus:outline-none"
                                    aria-label="Toggle user profile menu"
                                    title="Click to view profile & options"
                                >
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                                            {user.username || (isAdmin ? 'admin' : 'Public User')}
                                        </p>
                                        <p className="text-[11px] font-semibold text-slate-400 leading-tight">
                                            {isAdmin ? (
                                                <span className="text-blue-600 flex items-center gap-1 justify-end">
                                                    <ShieldCheck className="w-3 h-3" /> Verified Admin
                                                </span>
                                            ) : (
                                                <span className="text-emerald-600 flex items-center gap-1 justify-end">
                                                    <User className="w-3 h-3" /> Public Citizen
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                    
                                    <div
                                        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-sm ring-2 ring-white group-hover:scale-105 transition-transform"
                                        style={{
                                            background: isAdmin
                                                ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                                                : 'linear-gradient(135deg, #10b981, #059669)'
                                        }}
                                    >
                                        {isAdmin ? 'AD' : 'US'}
                                    </div>
                                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 ${isProfileOpen ? 'rotate-180 text-blue-600' : ''}`} />
                                </button>

                                {/* Dropdown Menu on Click */}
                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200/80 py-2 z-50 overflow-hidden"
                                            style={{ boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.15)' }}
                                        >
                                            {/* User Details Header */}
                                            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-sm"
                                                    style={{
                                                        background: isAdmin
                                                            ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                                                            : 'linear-gradient(135deg, #10b981, #059669)'
                                                    }}
                                                >
                                                    {isAdmin ? 'AD' : 'US'}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-bold text-slate-800 truncate">
                                                        {user.username || (isAdmin ? 'admin' : 'Public User')}
                                                    </p>
                                                    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded-full mt-0.5 ${
                                                        isAdmin ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                                                    }`}>
                                                        {isAdmin ? '🛡️ Verified Administrator' : '👤 Citizen / Public User'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Role Description Card */}
                                            <div className="px-4 py-2.5 bg-blue-50/50 border-b border-slate-100 text-xs text-slate-600">
                                                <p className="font-semibold text-slate-700 mb-0.5">Permissions:</p>
                                                <p className="text-[11px] text-slate-500">
                                                    {isAdmin
                                                        ? 'Full system access: analytics, case resolution, reports & registry control.'
                                                        : 'Limited citizen access: face search and registering missing child complaints only.'}
                                                </p>
                                            </div>

                                            {/* Navigation Shortcuts */}
                                            <div className="px-2 py-1.5 border-b border-slate-100">
                                                <p className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold text-slate-400">
                                                    Navigation
                                                </p>
                                                {isAdmin ? (
                                                    <>
                                                        <Link
                                                            to="/dashboard"
                                                            onClick={() => setIsProfileOpen(false)}
                                                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                        >
                                                            <LayoutDashboard className="w-4 h-4 text-blue-500" />
                                                            Analytics Dashboard
                                                        </Link>
                                                        <Link
                                                            to="/reports"
                                                            onClick={() => setIsProfileOpen(false)}
                                                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                        >
                                                            <FileText className="w-4 h-4 text-blue-500" />
                                                            System Reports & Logs
                                                        </Link>
                                                    </>
                                                ) : null}
                                                <Link
                                                    to="/search"
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                >
                                                    <Search className="w-4 h-4 text-blue-500" />
                                                    AI Facial Search
                                                </Link>
                                                <Link
                                                    to="/register"
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                >
                                                    <UserPlus className="w-4 h-4 text-amber-500" />
                                                    {isAdmin ? 'Register Child' : 'Register Missing Complaint'}
                                                </Link>
                                            </div>

                                            {/* Account & Logout */}
                                            <div className="px-2 py-1.5 space-y-0.5">
                                                <Link
                                                    to="/login"
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                                                >
                                                    <ArrowLeftRight className="w-4 h-4 text-slate-500" />
                                                    Switch Role / Change User
                                                </Link>
                                                <button
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        logout();
                                                    }}
                                                    className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors text-left"
                                                >
                                                    <LogOut className="w-4 h-4 text-red-500" />
                                                    Sign Out
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                            >
                                <LogIn className="w-3.5 h-3.5" />
                                Login
                            </Link>
                        )}
                    </div>
                </header>

                {/* Page content */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-6">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Layout;
