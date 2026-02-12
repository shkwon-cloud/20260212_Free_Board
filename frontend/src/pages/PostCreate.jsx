import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useState } from 'react';
import { Send, User, Lock, Heading, AlignLeft } from 'lucide-react';

const PostCreate = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: '', content: '', author: '', password: '' });

    const mutation = useMutation({
        mutationFn: (newPost) => client.post('/posts', newPost),
        onSuccess: (data) => navigate(`/posts/${data.data.id}`),
        onError: (error) => alert(error.response?.data?.detail || 'Failed to create post'),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate(form);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create New Thread</h1>
                <p className="text-slate-500">Share your thoughts with the world. No registration required.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <User size={16} className="text-indigo-500" /> Nickname
                        </label>
                        <input
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all"
                            placeholder="Your display name"
                            value={form.author}
                            onChange={(e) => setForm({ ...form, author: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Lock size={16} className="text-indigo-500" /> Password
                        </label>
                        <input
                            required
                            type="password"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all"
                            placeholder="For edit/delete"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        <Heading size={16} className="text-indigo-500" /> Title
                    </label>
                    <input
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 border-transparent focus:border-indigo-400 outline-none transition-all font-bold text-lg"
                        placeholder="What's the topic?"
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
                        placeholder="Write your content here..."
                        value={form.content}
                        onChange={(e) => setForm({ ...form, content: e.target.value })}
                    />
                </div>

                <button
                    type="submit"
                    disabled={mutation.isLoading}
                    className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-200 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                >
                    <Send size={20} />
                    {mutation.isLoading ? 'Creating...' : 'Publish Thread'}
                </button>
            </form>
        </div>
    );
};

export default PostCreate;
