import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Alert from '@/Components/Alert';

function CurrencyConverter() {
    const [amount, setAmount] = useState('');
    const [from, setFrom] = useState(() => document.cookie.match(/prefFrom=([^;]+)/)?.[1] || 'USD');
    const [to, setTo] = useState(() => document.cookie.match(/prefTo=([^;]+)/)?.[1] || 'LKR');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    async function convert() {
        if (!amount) return;
        setLoading(true);
        document.cookie = `prefFrom=${from};path=/;max-age=2592000`;
        document.cookie = `prefTo=${to};path=/;max-age=2592000`;
        try {
            const res = await fetch(`/currency/convert?amount=${amount}&from=${from}&to=${to}`);
            const data = await res.json();
            if (data.success) setResult(data);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    }

    const currencies = ['USD', 'LKR', 'EUR', 'GBP', 'AUD', 'CAD', 'INR', 'JPY', 'SGD'];

    return (
        <div className="flex flex-wrap items-center gap-3">
            <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Amount"
                style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                className="rounded-lg px-3 py-2 text-sm w-32 focus:outline-none focus:border-indigo-500"
            />
            <select value={from} onChange={e => setFrom(e.target.value)} style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }} className="rounded-lg px-3 py-2 text-sm">
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="text-gray-400">→</span>
            <select value={to} onChange={e => setTo(e.target.value)} style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }} className="rounded-lg px-3 py-2 text-sm">
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={convert} disabled={loading} style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition disabled:opacity-50">
                {loading ? 'Converting...' : 'Convert'}
            </button>
            {result && (
                <span style={{ color: '#a5b4fc' }} className="text-sm font-medium">
                    {result.amount} {result.from} = <strong>{result.converted} {result.to}</strong>
                </span>
            )}
            <span className="text-gray-500 text-xs">🍪 Preferences saved!</span>
        </div>
    );
}

export default function Index({ gigs, filters }) {
    const { auth, flash } = usePage().props;
    const currentUserId = auth.user.id;
    const [search, setSearch] = useState(filters?.search || '');
    const [category, setCategory] = useState(filters?.category || '');
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        if (flash?.success) setAlert({ type: 'success', message: flash.success });
        if (flash?.error) setAlert({ type: 'error', message: flash.error });
    }, [flash]);

    function handleSearch(e) {
        e.preventDefault();
        router.get('/gigs', { search, category }, { preserveState: true });
    }

    function clearFilters() {
        setSearch('');
        setCategory('');
        router.get('/gigs');
    }

    return (
        <AuthenticatedLayout>
            <Head title="Gigs" />
            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Freelance Gigs</h1>
                            <p className="text-gray-400 text-sm mt-1">Find or offer freelance services locally</p>
                        </div>
                        <Link
                            href="/gigs/create"
                            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                            className="text-white px-5 py-2 rounded-lg hover:opacity-90 transition font-medium"
                        >
                            + Post a Gig
                        </Link>
                    </div>

                    {/* Currency Converter */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-4 mb-8">
                        <h3 className="text-white font-semibold mb-3">💱 Currency Converter</h3>
                        <CurrencyConverter />
                    </div>

                    {/* Search & Filter */}
                    <form onSubmit={handleSearch} className="flex gap-3 mb-8">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search gigs..."
                            style={{ background: '#1a1d27', border: '1px solid #2d3148', color: '#e2e8f0' }}
                            className="flex-1 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
                        />
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            style={{ background: '#1a1d27', border: '1px solid #2d3148', color: '#e2e8f0' }}
                            className="rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
                        >
                            <option value="">All Categories</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Graphic Design">Graphic Design</option>
                            <option value="Photography">Photography</option>
                            <option value="Writing">Writing</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Video Editing">Video Editing</option>
                            <option value="Other">Other</option>
                        </select>
                        <button
                            type="submit"
                            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                            className="text-white px-5 py-2 rounded-lg hover:opacity-90 transition text-sm font-medium"
                        >
                            Search
                        </button>
                        {(search || category) && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                style={{ background: '#2d3148', color: '#9ca3af' }}
                                className="px-4 py-2 rounded-lg hover:text-white transition text-sm"
                            >
                                Clear
                            </button>
                        )}
                    </form>

                    {/* Results count */}
                    {(search || category) && (
                        <p className="text-gray-400 text-sm mb-4">{gigs.length} result{gigs.length !== 1 ? 's' : ''} found</p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {gigs.length === 0 && (
                            <div className="col-span-3 text-center text-gray-500 py-20">
                                No gigs found. Try a different search!
                            </div>
                        )}
                        {gigs.map((gig) => (
                            <div key={gig.id} style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-5 hover:border-emerald-500 transition">
                                <div className="flex items-center justify-between mb-3">
                                    <span style={{ background: '#064e3b', color: '#6ee7b7' }} className="text-xs px-3 py-1 rounded-full">
                                        {gig.category}
                                    </span>
                                    <p style={{ color: '#10b981' }} className="font-bold">${gig.price}</p>
                                </div>
                                <h2 className="text-white font-semibold text-lg mb-2">{gig.title}</h2>
                                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{gig.description}</p>
                                <p className="text-gray-500 text-xs mb-3">📍 {gig.location}</p>
                                <div className="flex items-center justify-between">
                                    <p className="text-gray-500 text-xs">by {gig.user?.name}</p>
                                    {gig.portfolio && (
                                        
                                        <a    href={`/storage/${gig.portfolio}`}
                                            target="_blank"
                                            style={{ color: '#6366f1' }}
                                            className="text-xs underline hover:opacity-80"
                                        >
                                            View Portfolio
                                        </a>
                                    )}
                                </div>
                                {gig.user?.id !== currentUserId && (
                                    <Link
                                        href={`/messages/${gig.user?.id}`}
                                        style={{ background: '#2d3148', color: '#6ee7b7' }}
                                        className="mt-3 w-full block text-center text-xs py-2 rounded-lg hover:opacity-80 transition"
                                    >
                                        💬 Message Freelancer
                                    </Link>
                                )}
                                <Link
                                    href={`/reviews/${gig.user?.id}?type=gig`}
                                    style={{ background: '#2d3148', color: '#fcd34d' }}
                                    className="mt-2 w-full block text-center text-xs py-2 rounded-lg hover:opacity-80 transition"
                                >
                                    ⭐ View Reviews
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}