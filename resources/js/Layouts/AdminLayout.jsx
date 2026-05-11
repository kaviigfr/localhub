import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function AdminLayout({ children, users, listings, gigs }) {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeSection, setActiveSection] = useState('dashboard');

    function deleteUser(id) {
        if (confirm('Delete this user?')) router.delete(`/admin/users/${id}`);
    }

    function deleteListing(id) {
        if (confirm('Delete this listing?')) router.delete(`/admin/listings/${id}`);
    }

    function deleteGig(id) {
        if (confirm('Delete this gig?')) router.delete(`/admin/gigs/${id}`);
    }

    function assignRole(userId, role) {
        router.post(`/admin/users/${userId}/role/${role}`);
    }

    const navItems = [
        { key: 'dashboard', label: 'Dashboard', icon: '📊' },
        { key: 'users', label: 'Users', icon: '👥' },
        { key: 'listings', label: 'Listings', icon: '🛒' },
        { key: 'gigs', label: 'Gigs', icon: '💼' },
    ];

    return (
        <div className="min-h-screen flex" style={{ background: '#0a0c12', color: '#e2e8f0' }}>

            {/* Sidebar */}
            <aside style={{ background: '#111318', borderRight: '1px solid #1e2130', width: sidebarOpen ? '240px' : '70px' }} className="min-h-screen flex flex-col transition-all duration-300">

                {/* Logo */}
                <div style={{ borderBottom: '1px solid #1e2130' }} className="p-4 flex items-center justify-between">
                    {sidebarOpen && (
                        <Link href="/dashboard" className="flex items-center gap-2">
                            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-7 h-7 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xs">L</span>
                            </div>
                            <span className="text-white font-bold">Local<span style={{ color: '#6366f1' }}>Hub</span></span>
                        </Link>
                    )}
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-white transition p-1">
                        {sidebarOpen ? '◀' : '▶'}
                    </button>
                </div>

                {/* Admin Badge */}
                {sidebarOpen && (
                    <div className="px-4 py-3">
                        <div style={{ background: '#1e2130', border: '1px solid #2d3148' }} className="rounded-lg p-3 flex items-center gap-3">
                            <div style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }} className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {auth.user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p className="text-white text-xs font-medium truncate w-32">{auth.user.name}</p>
                                <span style={{ background: '#f59e0b22', color: '#f59e0b' }} className="text-xs px-2 py-0.5 rounded-full">Admin</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Nav Items */}
                <nav className="flex-1 px-2 py-4 space-y-1">
                    {navItems.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setActiveSection(item.key)}
                            style={{
                                background: activeSection === item.key ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
                                color: activeSection === item.key ? 'white' : '#9ca3af',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                fontSize: '14px',
                                width: '100%',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                            className="hover:text-white transition"
                        >
                            <span className="text-lg">{item.icon}</span>
                            {sidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>

                {/* Back to App */}
                <div style={{ borderTop: '1px solid #1e2130' }} className="p-4">
                    <Link
                        href="/dashboard"
                        style={{ background: '#1e2130', color: '#9ca3af' }}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:text-white transition text-sm"
                    >
                        <span>🏠</span>
                        {sidebarOpen && <span>Back to App</span>}
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">

                {/* Top Bar */}
                <header style={{ background: '#111318', borderBottom: '1px solid #1e2130' }} className="px-6 py-4 flex items-center justify-between">
                    <h1 className="text-white font-semibold capitalize">{activeSection}</h1>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        <Link href="/logout" method="post" as="button" style={{ background: '#1e2130', border: '1px solid #2d3148' }} className="text-red-400 hover:text-red-300 text-sm px-3 py-1 rounded-lg transition">
                            Logout
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6">
                    {/* Dashboard stats */}
                    {activeSection === 'dashboard' && children}

                    {/* Users */}
                    {activeSection === 'users' && (
                        <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                            <h2 className="text-xl font-bold text-white mb-4">👥 Users</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #2d3148' }} className="text-left">
                                        <th className="pb-3 text-gray-400 font-medium">Name</th>
                                        <th className="pb-3 text-gray-400 font-medium">Email</th>
                                        <th className="pb-3 text-gray-400 font-medium">Role</th>
                                        <th className="pb-3 text-gray-400 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users?.map((user) => (
                                        <tr key={user.id} style={{ borderBottom: '1px solid #2d3148' }} className="hover:bg-white/5">
                                            <td className="py-3 text-white">{user.name}</td>
                                            <td className="py-3 text-gray-400">{user.email}</td>
                                            <td className="py-3">
                                                <select
                                                    defaultValue={user.roles[0]?.name || 'buyer'}
                                                    onChange={e => assignRole(user.id, e.target.value)}
                                                    style={{ background: '#2d3148', border: '1px solid #3d4168', color: '#a5b4fc' }}
                                                    className="rounded px-2 py-1 text-xs"
                                                >
                                                    <option value="admin">Admin</option>
                                                    <option value="seller">Seller</option>
                                                    <option value="buyer">Buyer</option>
                                                    <option value="freelancer">Freelancer</option>
                                                    <option value="client">Client</option>
                                                </select>
                                            </td>
                                            <td className="py-3">
                                                <button onClick={() => deleteUser(user.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Listings */}
                    {activeSection === 'listings' && (
                        <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                            <h2 className="text-xl font-bold text-white mb-4">🛒 Listings</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #2d3148' }} className="text-left">
                                        <th className="pb-3 text-gray-400 font-medium">Title</th>
                                        <th className="pb-3 text-gray-400 font-medium">Seller</th>
                                        <th className="pb-3 text-gray-400 font-medium">Price</th>
                                        <th className="pb-3 text-gray-400 font-medium">Category</th>
                                        <th className="pb-3 text-gray-400 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {listings?.map((listing) => (
                                        <tr key={listing.id} style={{ borderBottom: '1px solid #2d3148' }} className="hover:bg-white/5">
                                            <td className="py-3 text-white">{listing.title}</td>
                                            <td className="py-3 text-gray-400">{listing.user?.name}</td>
                                            <td className="py-3" style={{ color: '#6366f1' }}>${listing.price}</td>
                                            <td className="py-3 text-gray-400">{listing.category}</td>
                                            <td className="py-3">
                                                <button onClick={() => deleteListing(listing.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Gigs */}
                    {activeSection === 'gigs' && (
                        <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                            <h2 className="text-xl font-bold text-white mb-4">💼 Gigs</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #2d3148' }} className="text-left">
                                        <th className="pb-3 text-gray-400 font-medium">Title</th>
                                        <th className="pb-3 text-gray-400 font-medium">Freelancer</th>
                                        <th className="pb-3 text-gray-400 font-medium">Price</th>
                                        <th className="pb-3 text-gray-400 font-medium">Category</th>
                                        <th className="pb-3 text-gray-400 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {gigs?.map((gig) => (
                                        <tr key={gig.id} style={{ borderBottom: '1px solid #2d3148' }} className="hover:bg-white/5">
                                            <td className="py-3 text-white">{gig.title}</td>
                                            <td className="py-3 text-gray-400">{gig.user?.name}</td>
                                            <td className="py-3" style={{ color: '#10b981' }}>${gig.price}</td>
                                            <td className="py-3 text-gray-400">{gig.category}</td>
                                            <td className="py-3">
                                                <button onClick={() => deleteGig(gig.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}