import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ conversations, currentUserId }) {
    return (
        <AuthenticatedLayout>
            <Head title="Messages" />
            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-white mb-6">Messages</h1>
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl overflow-hidden">
                        {conversations.length === 0 && (
                            <div className="text-center text-gray-500 py-20">
                                No messages yet. Start a conversation from a listing or gig!
                            </div>
                        )}
                        {conversations.map((message) => {
                            const other = message.sender_id === currentUserId
                                ? message.receiver
                                : message.sender;
                            return (
                                <Link
                                    key={message.id}
                                    href={`/messages/${other.id}`}
                                    style={{ borderBottom: '1px solid #2d3148' }}
                                    className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition"
                                >
                                    <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold">
                                        {other.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-white font-medium">{other.name}</p>
                                        <p className="text-gray-400 text-sm truncate">{message.body}</p>
                                    </div>
                                    {!message.read && message.receiver_id === currentUserId && (
                                        <span style={{ background: '#6366f1' }} className="w-2 h-2 rounded-full"></span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}