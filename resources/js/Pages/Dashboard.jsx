import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';

export default function Dashboard({ myListings, myGigs }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.roles?.includes('admin');

    function deleteListing(id) {
        if (confirm('Delete this listing?')) router.delete(`/listings/${id}`);
    }

    function deleteGig(id) {
        if (confirm('Delete this gig?')) router.delete(`/gigs/${id}`);
    }

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">

                    {/* Welcome */}
                    <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="rounded-xl p-8">
                        <h1 className="text-3xl font-bold text-white">
                            Hey, {auth.user.name.split(' ')[0]} 👋
                        </h1>
                        <p className="text-indigo-200 mt-2">Welcome back to LocalHub. What are you doing today?</p>
                        <div className="flex gap-4 mt-6">
                            <Link
                                href="/listings/create"
                                className="bg-white text-indigo-600 px-5 py-2 rounded-lg font-medium hover:opacity-90 transition text-sm"
                            >
                                + Post a Listing
                            </Link>
                            <Link
                                href="/gigs/create"
                                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}
                                className="text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition text-sm"
                            >
                                + Post a Gig
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <Link href="/listings" style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 hover:border-indigo-500 transition">
                            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-white text-lg">🛒</span>
                            </div>
                            <h2 className="text-white font-semibold text-lg">Listings</h2>
                            <p className="text-gray-400 text-sm mt-1">Browse items for sale in your area</p>
                        </Link>

                        <Link href="/gigs" style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 hover:border-emerald-500 transition">
                            <div style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }} className="w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-white text-lg">💼</span>
                            </div>
                            <h2 className="text-white font-semibold text-lg">Gigs</h2>
                            <p className="text-gray-400 text-sm mt-1">Find or offer freelance services</p>
                        </Link>

                        {isAdmin ? (
                            <Link href="/admin" style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 hover:border-amber-500 transition">
                                <div style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }} className="w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-white text-lg">⚙️</span>
                                </div>
                                <h2 className="text-white font-semibold text-lg">Admin Panel</h2>
                                <p className="text-gray-400 text-sm mt-1">Manage users, listings and gigs</p>
                            </Link>
                        ) : (
                            <Link href="/messages" style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 hover:border-indigo-500 transition">
                                <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-white text-lg">💬</span>
                                </div>
                                <h2 className="text-white font-semibold text-lg">Messages</h2>
                                <p className="text-gray-400 text-sm mt-1">Chat with buyers and sellers</p>
                            </Link>
                        )}
                    </div>

                    {/* My Listings */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-white font-semibold text-lg">🛒 My Listings</h2>
                            <Link href="/listings/create" style={{ color: '#6366f1' }} className="text-sm hover:opacity-80">+ Add New</Link>
                        </div>
                        {myListings.length === 0 ? (
                            <p className="text-gray-500 text-sm">You haven't posted any listings yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {myListings.map((listing) => (
                                    <div key={listing.id} style={{ background: '#0f1117', border: '1px solid #2d3148' }} className="rounded-lg p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {listing.image ? (
                                                <img src={`/storage/${listing.image}`} className="w-12 h-12 rounded-lg object-cover" />
                                            ) : (
                                                <div style={{ background: '#2d3148' }} className="w-12 h-12 rounded-lg flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">No img</span>
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-white font-medium text-sm">{listing.title}</p>
                                                <p className="text-gray-400 text-xs">{listing.category} · {listing.location}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p style={{ color: '#6366f1' }} className="font-bold">${listing.price}</p>
                                            <button
                                                onClick={() => deleteListing(listing.id)}
                                                className="text-red-400 hover:text-red-300 text-xs"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* My Gigs */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-white font-semibold text-lg">💼 My Gigs</h2>
                            <Link href="/gigs/create" style={{ color: '#10b981' }} className="text-sm hover:opacity-80">+ Add New</Link>
                        </div>
                        {myGigs.length === 0 ? (
                            <p className="text-gray-500 text-sm">You haven't posted any gigs yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {myGigs.map((gig) => (
                                    <div key={gig.id} style={{ background: '#0f1117', border: '1px solid #2d3148' }} className="rounded-lg p-4 flex items-center justify-between">
                                        <div>
                                            <p className="text-white font-medium text-sm">{gig.title}</p>
                                            <p className="text-gray-400 text-xs">{gig.category} · {gig.location}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p style={{ color: '#10b981' }} className="font-bold">${gig.price}</p>
                                            <button
                                                onClick={() => deleteGig(gig.id)}
                                                className="text-red-400 hover:text-red-300 text-xs"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}