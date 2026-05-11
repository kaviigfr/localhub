import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen" style={{ background: '#0f1117', color: '#e2e8f0' }}>
            {/* Navbar */}
            <nav style={{ background: '#1a1d27', borderBottom: '1px solid #2d3148' }} className="px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-8 h-8 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">L</span>
                        </div>
                        <span className="text-white font-bold text-lg">Local<span style={{ color: '#6366f1' }}>Hub</span></span>
                    </Link>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link href="/listings" className={`text-sm transition ${currentPath.startsWith('/listings') ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Listings</Link>
                        <Link href="/gigs" className={`text-sm transition ${currentPath.startsWith('/gigs') ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Gigs</Link>
                        <Link href="/messages" className={`text-sm transition ${currentPath.startsWith('/messages') ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Messages</Link>
                        {auth.user.roles?.includes('admin') && (
                            <Link href="/admin" className={`text-sm transition ${currentPath.startsWith('/admin') ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Admin</Link>
                        )}
                    </div>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{ background: '#2d3148', border: '1px solid #3d4168' }}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition"
                        >
                            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {auth.user.name.charAt(0).toUpperCase()}
                            </div>
                            {auth.user.name}
                            <span className="text-xs">▼</span>
                        </button>
                        {menuOpen && (
                            <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg z-50">
                                <Link href="/profile" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-t-lg">Profile</Link>
                                <Link href="/logout" method="post" as="button" className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 rounded-b-lg">Logout</Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <main>{children}</main>
        </div>
    );
}