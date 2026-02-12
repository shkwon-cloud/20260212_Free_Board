import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { Plus, Eye, User, Calendar, Search } from 'lucide-react';
import { useState } from 'react';

const PostList = () => {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const { data: posts, isLoading, isError } = useQuery({
        queryKey: ['posts', page, search],
        queryFn: async () => {
            const response = await client.get('/posts', {
                params: { page, search: search || undefined }
            });
            return response.data;
        },
        keepPreviousData: true,
    });

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recent Discussions</h1>
                    <p className="text-slate-500 mt-1 text-sm">Join the open conversation without any barriers.</p>
                </div>
                <Link
                    to="/posts/new"
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-indigo-100 transition-all hover:-translate-y-0.5"
                >
                    <Plus size={18} />
                    <span>New Thread</span>
                </Link>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
                <input
                    type="text"
                    placeholder="Search by title or content..."
                    className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </form>

            {/* Post List */}
            <div className="grid gap-4">
                {isLoading ? (
                    Array(5).fill(0).map((_, i) => (
                        <div key={i} className="h-32 bg-white rounded-2xl border border-slate-200 animate-pulse" />
                    ))
                ) : isError ? (
                    <div className="text-center py-12 bg-red-50 rounded-2xl border border-red-100 text-red-600">
                        Error loading posts. Please try again.
                    </div>
                ) : posts?.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                        <p className="text-slate-400">No discussions found. Be the first to start one!</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <Link
                            key={post.id}
                            to={`/posts/${post.id}`}
                            className="group block bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
                        >
                            <div className="flex justify-between items-start gap-4">
                                <div className="space-y-2">
                                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {post.title}
                                    </h2>
                                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                                        <span className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-md">
                                            <User size={14} className="text-slate-400" /> {post.author}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={14} /> {new Date(post.created_at).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Eye size={14} /> {post.view_count} views
                                        </span>
                                    </div>
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                                    <Plus className="rotate-45 text-indigo-400" size={24} />
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-4">
                <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                >
                    Previous
                </button>
                <span className="text-sm font-semibold text-slate-600 px-4">Page {page}</span>
                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={posts?.length < 15}
                    className="px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default PostList;
