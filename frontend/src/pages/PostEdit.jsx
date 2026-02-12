import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useState, useEffect } from 'react';
import { Save, Lock, Heading, AlignLeft, ArrowLeft } from 'lucide-react';

const PostEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: '', content: '', password: '' });

    const { data: post, isLoading } = useQuery({
        queryKey: ['post', id],
        queryFn: async () => {
            const response = await client.get(`/posts/${id}`);
            return response.data;
        },
    });

    useEffect(() => {
        if (post) {
            setForm({ title: post.title, content: post.content, password: '' });
        }
    }, [post]);

    const mutation = useMutation({
        mutationFn: (updatedPost) => client.patch(`/posts/${id}`, updatedPost),
        onSuccess: () => navigate(`/posts/${id}`),
        onError: (error) => alert(error.response?.data?.detail || 'Wrong password or failed to update'),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate(form);
    };

    if (isLoading) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
                <ArrowLeft size={18} /> <span className="text-sm font-semibold">Cancel and go back</span>
            </button>

            <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900">Edit Thread</h1>
                <p className="text-slate-500">Modify your post details below.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1.5 text-xs text-amber-600 bg-amber-50 p-4 rounded-xl border border-amber-100 font-bold uppercase tracking-wider">
                    Note: You must enter the password set during creation to save changes.
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Heading size={16} className="text-indigo-500" /> Title
                        </label>
                        <input
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all font-bold"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <AlignLeft size={16} className="text-indigo-500" /> Content
                        </label>
                        <textarea
                            required
                            rows="10"
                            className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all resize-none"
                            value={form.content}
                            onChange={(e) => setForm({ ...form, content: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Lock size={16} className="text-indigo-500" /> Confirm Password
                        </label>
                        <input
                            required
                            type="password"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all"
                            placeholder="Enter your password to authorize edit"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={mutation.isLoading}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                >
                    <Save size={20} />
                    {mutation.isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
        </div>
    );
};

export default PostEdit;
