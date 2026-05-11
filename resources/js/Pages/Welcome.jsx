import { Link } from '@inertiajs/react';

export default function Welcome({ canLogin, canRegister }) {
    return (
        <div className="min-h-screen" style={{ background: '#0f1117', color: '#e2e8f0' }}>

            {/* Navbar */}
            <nav style={{ background: '#1a1d27', borderBottom: '1px solid #2d3148' }} className="px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-8 h-8 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">L</span>
                        </div>
                        <span className="text-white font-bold text-lg">Local<span style={{ color: '#6366f1' }}>Hub</span></span>
                    </div>
                    <div className="flex items-center gap-4">
                        {canLogin && <Link href="/login" className="text-gray-400 hover:text-white text-sm transition">Log in</Link>}
                        {canRegister && (
                            <Link href="/register" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition">
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="max-w-7xl mx-auto px-6 py-24 text-center">
                <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="inline-block text-white text-xs px-3 py-1 rounded-full mb-6 font-medium">
                    🚀 Your Local Community Platform
                </div>
                <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                    Buy, Sell & Find <br />
                    <span style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Freelance Talent
                    </span> Locally
                </h1>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                    LocalHub connects your community — list items for sale, offer your skills as a freelancer, and build a local reputation all in one place.
                </p>
                <div className="flex justify-center gap-4">
                    {canRegister && (
                        <Link href="/register" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition text-lg">
                            Join LocalHub Free
                        </Link>
                    )}
                    <Link href="/login" style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="text-white px-8 py-3 rounded-lg font-medium hover:border-indigo-500 transition text-lg">
                        Log In
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-white text-center mb-12">Everything in one place</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {[
                        { icon: '🛒', title: 'Buy & Sell', desc: 'List items for sale with photos, set your price, and connect with local buyers instantly.', color: '#6366f1' },
                        { icon: '💼', title: 'Freelance Gigs', desc: 'Offer your skills to the local community — from web dev to photography and everything in between.', color: '#10b981' },
                        { icon: '⭐', title: 'Reputation System', desc: 'Build trust with a unified rating across all your buying, selling and freelance activity.', color: '#f59e0b' },
                    ].map((feature, i) => (
                        <div key={i} style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 hover:border-indigo-500 transition">
                            <div style={{ background: feature.color + '22', color: feature.color }} className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-white text-center mb-12">How it works</h2>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                    {[
                        { step: '01', title: 'Create Account', desc: 'Sign up free with email or Google in seconds.' },
                        { step: '02', title: 'Post a Listing or Gig', desc: 'Add your item or service with photos and details.' },
                        { step: '03', title: 'Connect Locally', desc: 'Message buyers, sellers or freelancers near you.' },
                        { step: '04', title: 'Build Reputation', desc: 'Get reviews and grow your community presence.' },
                    ].map((item, i) => (
                        <div key={i} className="text-center">
                            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4">
                                {item.step}
                            </div>
                            <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-6 py-16 text-center">
                <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="rounded-2xl p-12">
                    <h2 className="text-3xl font-bold text-white mb-4">Ready to join your local community?</h2>
                    <p className="text-indigo-200 mb-8">Join LocalHub today and start buying, selling and freelancing locally.</p>
                    {canRegister && (
                        <Link href="/register" className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:opacity-90 transition text-lg">
                            Get Started for Free
                        </Link>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer style={{ borderTop: '1px solid #2d3148' }} className="text-center py-8 text-gray-500 text-sm">
                © 2026 LocalHub. Built with Laravel & React.
            </footer>

        </div>
    );
}