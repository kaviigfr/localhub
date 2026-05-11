import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import Alert from '@/Components/Alert';
import { useState } from 'react';

export default function Create() {
    const [alert, setAlert] = useState(null);

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        price: '',
        category: '',
        location: '',
        portfolio: null,
    });

    function validate() {
        const titleRegex = /^[a-zA-Z0-9\s]{3,100}$/;
        const priceRegex = /^\d+(\.\d{1,2})?$/;
        const locationRegex = /^[a-zA-Z\s,]{3,100}$/;

        if (!titleRegex.test(data.title)) {
            setAlert({ type: 'error', message: 'Title must be 3-100 characters, letters and numbers only!' });
            return false;
        }
        if (!priceRegex.test(data.price)) {
            setAlert({ type: 'error', message: 'Price must be a valid number (e.g. 10 or 10.99)!' });
            return false;
        }
        if (!locationRegex.test(data.location)) {
            setAlert({ type: 'error', message: 'Location must be letters only (e.g. Colombo, Sri Lanka)!' });
            return false;
        }
        return true;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validate()) return;
        post('/gigs', { forceFormData: true });
    }

    return (
        <AuthenticatedLayout>
            <Head title="Post a Gig" />
            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div style={{ background: '#1a1d27', border: '1px solid #2d3148' }} className="rounded-xl p-6">
                        <Link href="/gigs" className="text-gray-500 hover:text-gray-300 text-sm mb-4 inline-block transition">
                            ← Back to Gigs
                        </Link>
                        <h1 className="text-2xl font-bold text-white mb-6">Post a Gig</h1>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
                                    placeholder="What service are you offering?"
                                />
                                {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                <textarea
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
                                    rows="4"
                                    placeholder="Describe your service..."
                                />
                                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Price ($)</label>
                                <input
                                    type="number"
                                    value={data.price}
                                    onChange={e => setData('price', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
                                    placeholder="0.00"
                                />
                                {errors.price && <p className="text-red-400 text-sm mt-1">{errors.price}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                                <select
                                    value={data.category}
                                    onChange={e => setData('category', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
                                >
                                    <option value="">Select a category</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Graphic Design">Graphic Design</option>
                                    <option value="Photography">Photography</option>
                                    <option value="Writing">Writing</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Video Editing">Video Editing</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.category && <p className="text-red-400 text-sm mt-1">{errors.category}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={data.location}
                                    onChange={e => setData('location', e.target.value)}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
                                    placeholder="Your city or area"
                                />
                                {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Portfolio (PDF or Image)</label>
                                <input
                                    type="file"
                                    onChange={e => setData('portfolio', e.target.files[0])}
                                    style={{ background: '#0f1117', border: '1px solid #2d3148', color: '#e2e8f0' }}
                                    className="block w-full rounded-lg px-4 py-2"
                                    accept=".pdf,image/*"
                                />
                                {errors.portfolio && <p className="text-red-400 text-sm mt-1">{errors.portfolio}</p>}
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                                className="w-full text-white py-2 px-4 rounded-lg hover:opacity-90 transition disabled:opacity-50 font-medium"
                            >
                                {processing ? 'Posting...' : 'Post Gig'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}