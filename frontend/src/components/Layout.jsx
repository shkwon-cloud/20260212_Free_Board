import { Link } from 'react-router-dom';
import { MessageSquare, Github } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 italic selection:not-italic">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
                            <MessageSquare size={24} />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                            OpenBoard
                        </span>
                    </Link>

                    <nav className="flex items-center gap-6">
                        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                            Community
                        </Link>
                        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <Github size={20} />
                        </a>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 py-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white py-8 mt-auto">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <p className="text-sm text-slate-500">
                        &copy; 2026 OpenBoard. Minimal & Fast Community.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
