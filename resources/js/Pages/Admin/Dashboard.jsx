import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ users, listings, gigs, stats }) {
    return (
        <AdminLayout users={users} listings={listings} gigs={gigs}>
            <Head title="Admin Panel" />
            <div className="space-y-6">
                <h2 className="text-white font-bold text-xl mb-4">Overview</h2>
                <div className="grid grid-cols-3 gap-6">
                    <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="rounded-xl p-6 text-center">
                        <p className="text-4xl font-bold text-white">{stats.total_users}</p>
                        <p className="text-indigo-200 text-sm mt-1">Total Users</p>
                    </div>
                    <div style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }} className="rounded-xl p-6 text-center">
                        <p className="text-4xl font-bold text-white">{stats.total_listings}</p>
                        <p className="text-emerald-200 text-sm mt-1">Total Listings</p>
                    </div>
                    <div style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }} className="rounded-xl p-6 text-center">
                        <p className="text-4xl font-bold text-white">{stats.total_gigs}</p>
                        <p className="text-amber-200 text-sm mt-1">Total Gigs</p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}