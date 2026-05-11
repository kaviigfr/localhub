import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

function Stars({ rating }) {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} style={{ color: star <= rating ? '#f59e0b' : '#374151' }} className="text-lg">
                    ★
                </span>
            ))}
        </div>
    );
}

export default function Index({ reviews, average, user }) {
    const type = new URLSearchParams(window.location.search).get('type') || 'gig';

    const { data, setData, post, processing, errors, reset } = useForm({
        reviewed_id: user.id,
        rating: 5,
        comment: '',
        type: type,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/reviews', { onSuccess: () => reset('comment') });
    }

    return (
        <AuthenticatedLayout>
            <Head title={`Reviews for ${user.name}`} />
            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Header */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                        <div className="flex items-center gap-4">
                            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                                <div className="flex items-center gap-2 mt-1">
                                    <Stars rating={Math.round(average)} />
                                    <span className="text-gray-400 text-sm">{average} out of 5 ({reviews.length} reviews)</span>
                                </div>
                                <span style={{ background: '#2d3148', color: '#a5b4fc' }} className="text-xs px-2 py-1 rounded-full mt-1 inline-block capitalize">
                                    Reviewing for: {type}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Leave a Review */}
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                        <h2 className="text-white font-semibold text-lg mb-4">Leave a Review</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setData('rating', star)}
                                            style={{ color: star <= data.rating ? '#f59e0b' : '#374151' }}
                                            className="text-3xl hover:scale-110 transition"
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Comment</label>
                                <textarea
                                    value={data.comment}
                                    onChange={e => setData('comment', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
                                    rows="3"
                                    placeholder="Share your experience..."
                                />
                                {errors.comment && <p className="text-red-400 text-sm mt-1">{errors.comment}</p>}
                                {errors.review && <p className="text-red-400 text-sm mt-1">{errors.review}</p>}
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
                                className="w-full text-white py-2 px-4 rounded-lg hover:opacity-90 transition disabled:opacity-50 font-medium"
                            >
                                {processing ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    </div>

                    {/* Reviews List */}
                    <div className="space-y-4">
                        {reviews.length === 0 && (
                            <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6 text-center text-gray-500">
                                No reviews yet — be the first to leave one!
                            </div>
                        )}
                        {reviews.map((review) => (
                            <div key={review.id} style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-5">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                            {review.reviewer.name.charAt(0).toUpperCase()}
                                        </div>
                                        <p className="text-white font-medium text-sm">{review.reviewer.name}</p>
                                    </div>
                                    <Stars rating={review.rating} />
                                </div>
                                <p className="text-gray-400 text-sm">{review.comment}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span style={{ background: '#2d3148', color: '#a5b4fc' }} className="text-xs px-2 py-1 rounded-full capitalize">{review.type}</span>
                                    <span className="text-gray-500 text-xs">{new Date(review.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}