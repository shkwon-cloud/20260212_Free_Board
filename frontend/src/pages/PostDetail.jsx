import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate, Link } from 'react-router-dom';
import client from '../api/client';
import { User, Calendar, Eye, Trash2, Edit, CornerDownRight, MessageSquare, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [commentForm, setCommentForm] = useState({ author: '', content: '', password: '' });
    const [showDeleteModal, setShowDeleteModal] = useState({ type: null, id: null, password: '' });

    const { data: post, isLoading, isError } = useQuery({
        queryKey: ['post', id],
        queryFn: async () => {
            const response = await client.get(`/posts/${id}`);
            return response.data;
        },
    });

    const commentMutation = useMutation({
        mutationFn: (newComment) => client.post(`/posts/${id}/comments`, newComment),
        onSuccess: () => {
            queryClient.invalidateQueries(['post', id]);
            setCommentForm({ author: '', content: '', password: '' });
        },
        onError: (error) => alert(error.response?.data?.detail || 'Failed to add comment'),
    });

    const deleteMutation = useMutation({
        mutationFn: ({ type, targetId, password }) => {
            const endpoint = type === 'post' ? `/posts/${targetId}` : `/comments/${targetId}`;
            return client.delete(endpoint, { data: { password } });
        },
        onSuccess: (_, variables) => {
            if (variables.type === 'post') {
                navigate('/');
            } else {
                queryClient.invalidateQueries(['post', id]);
                setShowDeleteModal({ type: null, id: null, password: '' });
            }
        },
        onError: (error) => alert(error.response?.data?.detail || 'Wrong password'),
    });

    if (isLoading) return <div className="animate-pulse space-y-4 pt-10"><div className="h-12 bg-white rounded-xl w-3/4"></div><div className="h-64 bg-white rounded-xl"></div></div>;
    if (isError) return <div className="text-center py-20 text-red-500">Post not found.</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors group">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-semibold">Back to community</span>
            </Link>

            {/* Main Post */}
            <article className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs font-bold text-indigo-600 tracking-wider uppercase">
                        <span>#{post.id} Discussion</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 leading-tight">{post.title}</h1>
                    <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 border-b border-slate-100 pb-6">
                        <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                        <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(post.created_at).toLocaleDateString()}</span>
                        <span className="flex items-center gap-2"><Eye size={16} /> {post.view_count} views</span>
                    </div>
                </div>

                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                    <button
                        onClick={() => navigate(`/posts/${id}/edit`)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                    >
                        <Edit size={16} /> Edit
                    </button>
                    <button
                        onClick={() => setShowDeleteModal({ type: 'post', id: post.id, password: '' })}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                        <Trash2 size={16} /> Delete
                    </button>
                </div>
            </article>

            {/* Comments Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 text-xl font-bold text-slate-900">
                    <MessageSquare className="text-indigo-500" />
                    <h2>Comments ({post.comments.length})</h2>
                </div>

                {/* Comment List */}
                <div className="space-y-4">
                    {post.comments.map((comment) => (
                        <div key={comment.id} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex gap-4">
                            <div className="mt-1"><CornerDownRight className="text-slate-300" size={20} /></div>
                            <div className="flex-1 space-y-2">
                                <div className="flex justify-between items-start">
                                    <span className="text-sm font-bold text-slate-900">{comment.author}</span>
                                    <button
                                        onClick={() => setShowDeleteModal({ type: 'comment', id: comment.id, password: '' })}
                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                <p className="text-slate-600 text-sm whitespace-pre-wrap">{comment.content}</p>
                                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                                    {new Date(comment.created_at).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comment Form */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900">Leave a comment</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            placeholder="Nickname"
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
                            value={commentForm.author}
                            onChange={(e) => setCommentForm({ ...commentForm, author: e.target.value })}
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-none text-sm"
                            value={commentForm.password}
                            onChange={(e) => setCommentForm({ ...commentForm, password: e.target.value })}
                        />
                    </div>
                    <textarea
                        placeholder="What's on your mind?"
                        rows="3"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-none text-sm resize-none"
                        value={commentForm.content}
                        onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                    />
                    <button
                        disabled={!commentForm.author || !commentForm.content || !commentForm.password}
                        onClick={() => commentMutation.mutate(commentForm)}
                        className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Post Comment
                    </button>
                </div>
            </section>

            {/* Delete Modal */}
            {showDeleteModal.type && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                        <h3 className="text-xl font-black text-slate-900 mb-2">Delete {showDeleteModal.type}?</h3>
                        <p className="text-slate-500 text-sm mb-6">This action cannot be undone. Please enter the password you set during creation.</p>
                        <input
                            type="password"
                            placeholder="Enter password"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-none mb-4"
                            value={showDeleteModal.password}
                            onChange={(e) => setShowDeleteModal({ ...showDeleteModal, password: e.target.value })}
                            autoFocus
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowDeleteModal({ type: null, id: null, password: '' })}
                                className="flex-1 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => deleteMutation.mutate({ type: showDeleteModal.type, targetId: showDeleteModal.id, password: showDeleteModal.password })}
                                className="flex-1 py-3 text-sm font-bold bg-red-600 text-white hover:bg-red-700 rounded-xl shadow-lg shadow-red-100 transition-all"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostDetail;
