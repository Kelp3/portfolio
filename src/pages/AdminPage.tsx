import { onAuthStateChanged, User } from 'firebase/auth';
import { AlertCircle, CheckCircle2, Inbox, LogIn, LogOut, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  deleteContactMessage,
  fetchContactMessages,
  updateContactMessageStatus,
} from '../lib/contactService';
import { auth, signInWithGoogle, signOutAdmin } from '../lib/firebase';
import { ContactMessageItem, ContactStatus } from '../types/contact';
import { usePageMeta } from '../utils/seo';

const ADMIN_EMAIL = 'kelpikl30@gmail.com';

export function AdminPage() {
  usePageMeta({
    title: 'Client Inquiry Inbox — Netium Technologies Limited',
    description: 'Authorized inbox management for Netium Technologies Limited inquiries.',
    path: '/admin',
  });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const isAdmin = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  const loadInbox = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const list = await fetchContactMessages();
      setMessages(list);
    } catch {
      setFeedback({ type: 'error', text: 'Unable to load inquiry messages.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      void loadInbox();
    }
  }, [isAdmin]);

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    setBusyId(id);
    setFeedback(null);
    try {
      await updateContactMessageStatus(id, status);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      setFeedback({ type: 'success', text: `Inquiry marked as ${status}.` });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to update inquiry status.' });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setFeedback(null);
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Inquiry removed.' });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to delete inquiry.' });
    } finally {
      setBusyId(null);
    }
  };

  if (!authReady) {
    return (
      <main className="py-24 bg-[#030712]">
        <div className="max-w-md mx-auto px-6 text-center text-sm text-slate-400">
          Verifying session...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="py-24 bg-[#030712]">
        <div className="max-w-md mx-auto px-6">
          <div className="p-8 rounded-2xl border border-cyan-500/20 bg-[#091124] space-y-5 text-center">
            <h1 className="font-display text-2xl font-bold text-white">
              Netium Inquiry Inbox
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Sign in with the authorised administrator account to review and manage client inquiries.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in with Google</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="py-24 bg-[#030712]">
        <div className="max-w-md mx-auto px-6">
          <div className="p-8 rounded-2xl border border-white/10 bg-[#091124] space-y-5 text-center">
            <h1 className="font-display text-2xl font-bold text-white">Access Restricted</h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Signed in as <span className="text-slate-200">{user.email}</span>. Only authorised
              Netium administrators may access private client inquiries.
            </p>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-white/30 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 sm:py-16 bg-[#030712]">
      <div className="max-w-[1120px] mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-[#22D3EE]">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Client Inquiries ({messages.length})
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">Signed in as {user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 border border-white/10 hover:border-white/25 rounded-lg w-fit"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
              feedback.type === 'success'
                ? 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-cyan-100'
                : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {loading ? (
          <div className="p-8 rounded-2xl border border-white/10 bg-[#091124] text-sm text-slate-400">
            Loading inquiries...
          </div>
        ) : messages.length === 0 ? (
          <div className="p-8 rounded-2xl border border-white/10 bg-[#091124] text-sm text-slate-400">
            No inquiries received yet.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <article
                key={msg.id}
                className="p-6 rounded-2xl border border-white/10 bg-[#091124] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-white">{msg.subject}</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      {msg.senderName} &lt;{msg.senderEmail}&gt;{' '}
                      {msg.createdAtIso && `· ${msg.createdAtIso.slice(0, 10)}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for ${msg.subject}`}
                      disabled={busyId === msg.id}
                      value={msg.status}
                      onChange={(e) =>
                        void handleStatusChange(msg.id, e.target.value as ContactStatus)
                      }
                      className="h-9 px-3 rounded-lg border border-white/15 bg-[#030712] text-xs text-white"
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>

                    {confirmDeleteId === msg.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === msg.id}
                          onClick={() => void handleDelete(msg.id)}
                          className="px-3 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 text-xs text-slate-400 hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Delete inquiry ${msg.subject}`}
                        onClick={() => setConfirmDeleteId(msg.id)}
                        className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap pt-3 border-t border-white/[0.06]">
                  {msg.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
