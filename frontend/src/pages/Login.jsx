import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, User, Lock, Loader2, Eye, EyeOff, CheckCircle, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
    const [roleTab, setRoleTab] = useState('admin'); // 'admin' or 'user'
    
    // Admin state
    const [adminUsername, setAdminUsername] = useState('admin');
    const [adminPassword, setAdminPassword] = useState('admin123');
    const [showPassword, setShowPassword] = useState(false);
    
    // User state (no password needed)
    const [userName, setUserName] = useState('');
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { loginAdmin, loginUser } = useAuth();

    const handleAdminSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await loginAdmin(adminUsername, adminPassword);
            toast.success('Administrator authenticated successfully');
        } catch (error) {
            console.error(error);
            const msg = error.response?.data?.detail || 'Invalid administrator credentials';
            toast.error(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUserSubmit = async (e) => {
        if (e) e.preventDefault();
        setIsSubmitting(true);
        try {
            await loginUser(userName || 'Public Citizen');
            toast.success('Logged in as User. Search and Complaint Registration enabled.');
        } catch (error) {
            console.error(error);
            toast.error('Failed to start session');
        } finally {
            setIsSubmitting(false);
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };
    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
    };

    const features = [
        'AI-powered facial recognition & vector matching',
        'Direct Missing Child complaint registration',
        'Instant national database similarity scan',
    ];

    return (
        <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #eff6ff 100%)' }}>

            {/* Left branding panel */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="hidden lg:flex w-1/2 items-center justify-center p-16"
                style={{ background: 'linear-gradient(160deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)' }}
            >
                <div className="max-w-lg text-center">
                    {/* Logo */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex justify-center mb-10"
                    >
                        <div className="w-24 h-24 rounded-3xl flex items-center justify-center"
                            style={{ background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
                            <ShieldAlert className="w-12 h-12 text-white" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-black text-white mb-3"
                    >
                        MCIS
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-blue-100 text-lg mb-10"
                    >
                        Missing Child Identification & Recovery System
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-3 text-left"
                    >
                        {features.map((f, i) => (
                            <motion.div
                                key={f}
                                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + i * 0.1 }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                            >
                                <CheckCircle className="w-5 h-5 text-white shrink-0" />
                                <span className="text-white font-medium text-sm">{f}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="mt-10 grid grid-cols-3 gap-3"
                    >
                        {[
                            { val: '98.4%', label: 'Accuracy' },
                            { val: '< 2s', label: 'Match Speed' },
                            { val: '24/7', label: 'Uptime' }
                        ].map(s => (
                            <div key={s.label} className="rounded-xl p-3 text-center"
                                style={{ background: 'rgba(255,255,255,0.15)' }}>
                                <div className="text-xl font-black text-white">{s.val}</div>
                                <div className="text-xs text-blue-200 mt-0.5">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            {/* Right form container */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
                <motion.div
                    variants={container} initial="hidden" animate="show"
                    className="w-full max-w-md"
                >
                    {/* Mobile logo */}
                    <motion.div variants={item} className="lg:hidden flex justify-center mb-6">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', boxShadow: '0 8px 24px rgba(59,130,246,0.4)' }}>
                            <ShieldAlert className="w-7 h-7 text-white" />
                        </div>
                    </motion.div>

                    {/* Main Card */}
                    <motion.div
                        variants={item}
                        className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
                        style={{ boxShadow: '0 20px 60px rgba(59,130,246,0.12)' }}
                    >
                        {/* Role Selector Tabs */}
                        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8 border border-slate-200">
                            <button
                                type="button"
                                onClick={() => setRoleTab('admin')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                                    roleTab === 'admin'
                                        ? 'bg-white text-blue-700 shadow-sm border border-slate-200 font-bold'
                                        : 'text-slate-500 hover:text-slate-800'
                                }`}
                            >
                                <ShieldCheck className="w-4 h-4 text-blue-600" />
                                Login as Admin
                            </button>
                            <button
                                type="button"
                                onClick={() => setRoleTab('user')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                                    roleTab === 'user'
                                        ? 'bg-white text-blue-700 shadow-sm border border-slate-200 font-bold'
                                        : 'text-slate-500 hover:text-slate-800'
                                }`}
                            >
                                <User className="w-4 h-4 text-emerald-600" />
                                Login as User
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            {roleTab === 'admin' ? (
                                /* ADMIN LOGIN FORM — Requires strict validation & verification */
                                <motion.div
                                    key="admin-form"
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 15 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div className="mb-6">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-2xl font-black text-slate-800">Admin Portal</h2>
                                            <span className="px-2 py-0.5 text-[11px] font-bold bg-blue-100 text-blue-700 rounded-full">
                                                Verified Access
                                            </span>
                                        </div>
                                        <p className="text-slate-500 mt-1 text-sm">
                                            Credentials verification required for complete administrative privileges.
                                        </p>
                                    </div>

                                    <form onSubmit={handleAdminSubmit} className="space-y-4">
                                        {/* Admin Username */}
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Username</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                                    <User className="h-4 w-4 text-slate-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    required
                                                    value={adminUsername}
                                                    onChange={e => setAdminUsername(e.target.value)}
                                                    placeholder="admin"
                                                    className="input-field pl-10"
                                                />
                                            </div>
                                        </div>

                                        {/* Admin Password */}
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                                    <Lock className="h-4 w-4 text-slate-400" />
                                                </div>
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    required
                                                    value={adminPassword}
                                                    onChange={e => setAdminPassword(e.target.value)}
                                                    placeholder="••••••••"
                                                    className="input-field pl-10 pr-10"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(v => !v)}
                                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-blue-500 transition-colors"
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Hint badge */}
                                        <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between text-xs text-blue-700">
                                            <span>Default: <strong>admin</strong> / <strong>admin123</strong></span>
                                            <button
                                                type="button"
                                                onClick={() => { setAdminUsername('admin'); setAdminPassword('admin123'); }}
                                                className="underline font-semibold hover:text-blue-900"
                                            >
                                                Auto-fill
                                            </button>
                                        </div>

                                        {/* Submit Button */}
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="btn-primary w-full py-3 text-base font-bold shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 mt-2"
                                        >
                                            {isSubmitting ? (
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            ) : (
                                                <>
                                                    <span>Verify & Sign In as Admin</span>
                                                    <ArrowRight className="w-4 h-4" />
                                                </>
                                            )}
                                        </motion.button>
                                    </form>
                                </motion.div>
                            ) : (
                                /* USER LOGIN FORM — NO validation or verification required */
                                <motion.div
                                    key="user-form"
                                    initial={{ opacity: 0, x: 15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -15 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div className="mb-6">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-2xl font-black text-slate-800">Citizen & User Portal</h2>
                                            <span className="px-2 py-0.5 text-[11px] font-bold bg-emerald-100 text-emerald-700 rounded-full">
                                                No Password Needed
                                            </span>
                                        </div>
                                        <p className="text-slate-500 mt-1 text-sm">
                                            Instant access for citizens. Only allowed to search and file child missing complaints.
                                        </p>
                                    </div>

                                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6 text-sm text-emerald-800 space-y-2">
                                        <div className="flex items-center gap-2 font-bold text-emerald-900">
                                            <Sparkles className="w-4 h-4 text-emerald-600" />
                                            <span>User Permissions</span>
                                        </div>
                                        <ul className="text-xs space-y-1 pl-5 list-disc text-emerald-700">
                                            <li>AI Face Recognition Search</li>
                                            <li>Register Child Missing Complaint</li>
                                            <li>Restricted: Admin Dashboard & Reports hidden</li>
                                        </ul>
                                    </div>

                                    <form onSubmit={handleUserSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                Your Name / Organization <span className="text-slate-400 font-normal">(Optional)</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                                    <User className="h-4 w-4 text-slate-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={userName}
                                                    onChange={e => setUserName(e.target.value)}
                                                    placeholder="e.g. Rahul Sharma or Citizen"
                                                    className="input-field pl-10"
                                                />
                                            </div>
                                        </div>

                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full py-3.5 text-base font-bold text-white rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                                            style={{
                                                background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                                                boxShadow: '0 8px 24px rgba(16, 185, 129, 0.35)'
                                            }}
                                        >
                                            {isSubmitting ? (
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            ) : (
                                                <>
                                                    <span>Login as User (Instant Access)</span>
                                                    <ArrowRight className="w-4 h-4" />
                                                </>
                                            )}
                                        </motion.button>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    <motion.p variants={item} className="mt-5 text-center text-xs text-slate-400">
                        🛡️ Missing Child Identification System · Role Based Access Control
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
