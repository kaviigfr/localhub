import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Show({ messages, receiver, currentUserId }) {
    const { data, setData, post, processing, reset } = useForm({
        receiver_id: receiver.id,
        body: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/messages', {
            onSuccess: () => reset('body'),
        });
    }

    return (
        <AuthenticatedLayout>
            <Head title={`Chat with ${receiver.name}`} />
            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">

                    {/* Header */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-t-xl px-6 py-4 flex items-center gap-4">
                        <Link href="/messages" className="text-gray-400 hover:text-white transition">←</Link>
                        <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {receiver.name.charAt(0).toUpperCase()}
                        </div>
                        <p className="text-white font-semibold">{receiver.name}</p>
                    </div>

                    {/* Messages */}
                    <div style={{ background: '#0f1117', border: '1px solid #2d3148', borderTop: 'none', minHeight: '400px' }} className="px-6 py-4 space-y-4">
                        {messages.length === 0 && (
                            <p className="text-center text-gray-500 py-10">No messages yet. Say hello! 👋</p>
                        )}
                        {messages.map((message) => {
                            const isMe = message.sender_id === currentUserId;
                            return (
                                <div key={message.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    <div
                                        style={{
                                            background: isMe ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : '#1a1d27',
                                            border: isMe ? 'none' : '1px solid #2d3148',
                                            maxWidth: '70%'
                                        }}
                                        className="rounded-xl px-4 py-2"
                                    >
                                        <p className="text-white text-sm">{message.body}</p>
                                        <p className="text-xs mt-1 opacity-50 text-white">
                                            {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Input */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148', borderTop: 'none' }} className="rounded-b-xl px-6 py-4">
                        <form onSubmit={handleSubmit} className="flex gap-3">
                            <input
                                type="text"
                                value={data.body}
                                onChange={e => setData('body', e.target.value)}
                                style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                className="flex-1 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
                                placeholder="Type a message..."
                            />
                            <button
                                type="submit"
                                disabled={processing || !data.body}
                                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                                className="text-white px-5 py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50 text-sm font-medium"
                            >
                                Send
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}