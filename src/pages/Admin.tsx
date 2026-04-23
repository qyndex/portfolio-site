import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import type { ContactSubmission } from '../types/database';
import type { Session } from '@supabase/supabase-js';

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check existing session
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500" aria-label="Loading">Loading...</p>
      </div>
    );
  }

  if (!session) {
    return <LoginForm />;
  }

  return <AdminDashboard session={session} />;
}

// ---------- Login Form ----------

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm w-full bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>

        {error && (
          <div role="alert" className="mb-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              disabled={submitting}
              aria-label="Admin email"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              disabled={submitting}
              aria-label="Admin password"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Sign in"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          <a href="/" className="text-indigo-600 hover:text-indigo-800" aria-label="Back to portfolio">
            &larr; Back to portfolio
          </a>
        </p>
      </div>
    </div>
  );
}

// ---------- Admin Dashboard ----------

function AdminDashboard({ session }: { session: Session }) {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    fetchSubmissions();
  }, []);

  async function fetchSubmissions() {
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setSubmissions((data as ContactSubmission[]) ?? []);
    }
    setLoading(false);
  }

  async function markAsRead(id: string) {
    const { error: updateError } = await supabase
      .from('contact_submissions')
      .update({ status: 'read' })
      .eq('id', id);

    if (!updateError) {
      setSubmissions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'read' as const } : s))
      );
    }
  }

  async function markAsUnread(id: string) {
    const { error: updateError } = await supabase
      .from('contact_submissions')
      .update({ status: 'unread' })
      .eq('id', id);

    if (!updateError) {
      setSubmissions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'unread' as const } : s))
      );
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  const filtered = submissions.filter((s) => {
    if (filter === 'all') return true;
    return s.status === filter;
  });

  const unreadCount = submissions.filter((s) => s.status === 'unread').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">{session.user.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-sm text-indigo-600 hover:text-indigo-800"
              aria-label="View portfolio"
            >
              View Portfolio
            </a>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-gray-800 border border-gray-300 px-3 py-1 rounded"
              aria-label="Sign out"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            Contact Submissions
            {unreadCount > 0 && (
              <span className="ml-2 bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-sm font-medium">
                {unreadCount} unread
              </span>
            )}
          </h2>

          <div className="flex gap-2">
            {(['all', 'unread', 'read'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
                aria-label={`Filter ${f}`}
                aria-pressed={filter === f}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="space-y-4" aria-label="Loading submissions">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/4 mb-4" />
                <div className="h-4 bg-gray-200 rounded w-full" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div role="alert" className="text-red-600 text-center py-8">
            <p>{error}</p>
            <button
              onClick={fetchSubmissions}
              className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm"
              aria-label="Retry loading submissions"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="text-gray-500 text-center py-8">
            {filter === 'all'
              ? 'No contact submissions yet.'
              : `No ${filter} submissions.`}
          </p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-4">
            {filtered.map((submission) => (
              <div
                key={submission.id}
                className={`bg-white rounded-lg shadow p-6 ${
                  submission.status === 'unread' ? 'border-l-4 border-indigo-500' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{submission.name}</h3>
                    <a
                      href={`mailto:${submission.email}`}
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                      aria-label={`Email ${submission.name}`}
                    >
                      {submission.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">
                      {new Date(submission.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {submission.status === 'unread' ? (
                      <button
                        onClick={() => markAsRead(submission.id)}
                        className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 transition-colors"
                        aria-label={`Mark message from ${submission.name} as read`}
                      >
                        Mark as Read
                      </button>
                    ) : (
                      <button
                        onClick={() => markAsUnread(submission.id)}
                        className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                        aria-label={`Mark message from ${submission.name} as unread`}
                      >
                        Mark as Unread
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-gray-700 mt-3 whitespace-pre-wrap">{submission.message}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
