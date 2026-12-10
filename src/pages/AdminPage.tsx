import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  FolderKanban,
  Inbox,
  LogIn,
  LogOut,
  Plus,
  Save,
  Trash2,
  UserCog,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { usePortfolio } from '../context/PortfolioContext';
import { signInWithGoogle, signOutAdmin } from '../lib/firebase';
import {
  deleteContactMessage,
  estimateReadingTime,
  fetchContactMessages,
  removeArticle,
  removeProject,
  saveArticle,
  saveProject,
  saveSiteProfile,
  seedStarterContentToFirestore,
  slugify,
  updateContactMessageStatus,
} from '../lib/portfolioService';
import {
  ArticleItem,
  ContactMessageItem,
  ContactStatus,
  ProjectItem,
  SiteProfile,
} from '../types/portfolio';
import { usePageMeta } from '../utils/seo';

type AdminTab = 'articles' | 'projects' | 'profile' | 'inbox';

const BLOG_CATEGORIES = [
  'Software Development',
  'JavaScript & React',
  'Python Programming',
  'Backend Development',
  'APIs & Integrations',
  'Web Development Tutorials',
  'Programming Challenges',
  'Learning Notes',
  'Technology Trends',
];

const PROJECT_CATEGORIES = ['Full-Stack', 'Backend & APIs', 'Frontend UI', 'Tools & Automation'];

function createEmptyArticle(): ArticleItem {
  return {
    id: '',
    slug: '',
    title: '',
    excerpt: '',
    content: '## Introduction\n\nWrite your technical article here using Markdown and fenced code blocks.\n\n```ts\nconsole.log("Hello, world");\n```',
    category: 'Software Development',
    tags: ['Software Engineering'],
    coverImageUrl: '',
    featured: false,
    published: false,
    readingTimeMinutes: 1,
    authorName: 'Gideon Katwa',
    publishedDate: new Date().toISOString().slice(0, 10),
  };
}

function createEmptyProject(): ProjectItem {
  return {
    id: '',
    slug: '',
    title: '',
    summary: '',
    category: 'Full-Stack',
    technologies: ['React.js', 'TypeScript'],
    features: ['Responsive user interface', 'REST API integration'],
    screenshotUrl: '',
    githubUrl: '',
    liveUrl: '',
    isSampleTemplate: false,
    challenge: '',
    implementation: '',
    outcome: '',
    featured: false,
    published: false,
    sortOrder: 10,
  };
}

export function AdminPage() {
  const {
    authReady,
    user,
    isAdmin,
    profile,
    projects,
    articles,
    profileInDb,
    projectsInDb,
    articlesInDb,
    refreshAll,
  } = usePortfolio();

  usePageMeta({
    title: 'Studio Admin — Gideon Katwa',
    description: 'Manage portfolio profile, projects, technical blog articles, and contact messages.',
    path: '/admin',
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('articles');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Article editor state
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [articleTagsText, setArticleTagsText] = useState('');
  const [previewMarkdown, setPreviewMarkdown] = useState(false);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);

  // Project editor state
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);
  const [projectTechText, setProjectTechText] = useState('');
  const [projectFeaturesText, setProjectFeaturesText] = useState('');
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<string | null>(null);

  // Profile editor state
  const [profileDraft, setProfileDraft] = useState<SiteProfile>(profile);
  useEffect(() => {
    setProfileDraft(profile);
  }, [profile]);

  // Inbox state
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [confirmDeleteMessageId, setConfirmDeleteMessageId] = useState<string | null>(null);

  const loadInbox = async () => {
    setLoadingMessages(true);
    try {
      const list = await fetchContactMessages();
      setMessages(list);
    } catch {
      setFeedback({ type: 'error', text: 'Failed to load contact inbox messages.' });
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (isAdmin && activeTab === 'inbox') {
      void loadInbox();
    }
  }, [isAdmin, activeTab]);

  const handleSignIn = async () => {
    setFeedback(null);
    try {
      await signInWithGoogle();
    } catch {
      setFeedback({ type: 'error', text: 'Google sign-in was cancelled or failed.' });
    }
  };

  const handleSeedDatabase = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      await seedStarterContentToFirestore();
      await refreshAll();
      setFeedback({
        type: 'success',
        text: 'Starter profile, sample projects, and technical articles are now saved in Firestore.',
      });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to initialize starter content in Firestore.' });
    } finally {
      setBusy(false);
    }
  };

  // --- Article Handlers ---
  const openArticleEditor = (article: ArticleItem | null) => {
    setFeedback(null);
    setPreviewMarkdown(false);
    if (article) {
      setEditingArticle({ ...article });
      setArticleTagsText(article.tags.join(', '));
      setIsNewArticle(false);
    } else {
      const empty = createEmptyArticle();
      setEditingArticle(empty);
      setArticleTagsText(empty.tags.join(', '));
      setIsNewArticle(true);
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    if (editingArticle.title.trim().length < 4) {
      setFeedback({ type: 'error', text: 'Article title must be at least 4 characters.' });
      return;
    }
    if (editingArticle.excerpt.trim().length < 10) {
      setFeedback({ type: 'error', text: 'Article excerpt must be at least 10 characters.' });
      return;
    }
    if (editingArticle.content.trim().length < 20) {
      setFeedback({ type: 'error', text: 'Article content must be at least 20 characters.' });
      return;
    }

    setBusy(true);
    setFeedback(null);
    try {
      const computedSlug = slugify(editingArticle.slug || editingArticle.title) || `article-${Date.now()}`;
      const computedId = isNewArticle
        ? `${computedSlug.slice(0, 80)}-${Date.now().toString(36)}`
        : editingArticle.id;
      const tags = articleTagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 10);

      await saveArticle(
        {
          ...editingArticle,
          id: computedId,
          slug: computedSlug,
          tags,
        },
        isNewArticle
      );
      await refreshAll();
      setEditingArticle(null);
      setFeedback({ type: 'success', text: 'Article saved successfully.' });
    } catch {
      setFeedback({ type: 'error', text: 'Unable to save article. Please check your inputs.' });
    } finally {
      setBusy(false);
    }
  };

  const handleToggleArticlePublish = async (article: ArticleItem) => {
    setBusy(true);
    setFeedback(null);
    try {
      await saveArticle({ ...article, published: !article.published }, false);
      await refreshAll();
      setFeedback({
        type: 'success',
        text: article.published ? 'Article unpublished (moved to drafts).' : 'Article published.',
      });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to update publication status.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await removeArticle(id);
      setConfirmDeleteArticleId(null);
      await refreshAll();
      setFeedback({ type: 'success', text: 'Article deleted.' });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to delete article.' });
    } finally {
      setBusy(false);
    }
  };

  // --- Project Handlers ---
  const openProjectEditor = (project: ProjectItem | null) => {
    setFeedback(null);
    if (project) {
      setEditingProject({ ...project });
      setProjectTechText(project.technologies.join(', '));
      setProjectFeaturesText(project.features.join('\n'));
      setIsNewProject(false);
    } else {
      const empty = createEmptyProject();
      setEditingProject(empty);
      setProjectTechText(empty.technologies.join(', '));
      setProjectFeaturesText(empty.features.join('\n'));
      setIsNewProject(true);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    if (editingProject.title.trim().length < 2 || editingProject.summary.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Project title (min 2 chars) and summary (min 10 chars) are required.',
      });
      return;
    }

    setBusy(true);
    setFeedback(null);
    try {
      const computedSlug = slugify(editingProject.slug || editingProject.title) || `project-${Date.now()}`;
      const computedId = isNewProject
        ? `${computedSlug.slice(0, 80)}-${Date.now().toString(36)}`
        : editingProject.id;
      const technologies = projectTechText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 15);
      const features = projectFeaturesText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean)
        .slice(0, 12);

      await saveProject(
        {
          ...editingProject,
          id: computedId,
          slug: computedSlug,
          technologies,
          features,
        },
        isNewProject
      );
      await refreshAll();
      setEditingProject(null);
      setFeedback({ type: 'success', text: 'Project saved successfully.' });
    } catch {
      setFeedback({ type: 'error', text: 'Unable to save project. Please check your inputs.' });
    } finally {
      setBusy(false);
    }
  };

  const handleToggleProjectPublish = async (project: ProjectItem) => {
    setBusy(true);
    setFeedback(null);
    try {
      await saveProject({ ...project, published: !project.published }, false);
      await refreshAll();
      setFeedback({
        type: 'success',
        text: project.published ? 'Project hidden from public portfolio.' : 'Project published.',
      });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to update project visibility.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await removeProject(id);
      setConfirmDeleteProjectId(null);
      await refreshAll();
      setFeedback({ type: 'success', text: 'Project deleted.' });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to delete project.' });
    } finally {
      setBusy(false);
    }
  };

  // --- Profile Handler ---
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      await saveSiteProfile(profileDraft);
      await refreshAll();
      setFeedback({ type: 'success', text: 'Portfolio profile, bio, and skills updated.' });
    } catch {
      setFeedback({ type: 'error', text: 'Failed to save profile settings.' });
    } finally {
      setBusy(false);
    }
  };

  // --- Auth Gate Views ---
  if (!authReady) {
    return (
      <main className="py-24">
        <div className="max-w-md mx-auto px-6 text-center text-slate-400">
          Checking authentication status...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="py-24">
        <div className="max-w-md mx-auto px-6">
          <div className="p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-6 text-center">
            <h1 className="font-display text-2xl font-semibold text-white">
              Portfolio &amp; Blog Studio
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Sign in with the verified owner Google account to publish technical articles, manage
              projects, update your bio, and read contact messages.
            </p>
            {feedback && (
              <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs text-rose-200">
                {feedback.text}
              </div>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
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
      <main className="py-24">
        <div className="max-w-md mx-auto px-6">
          <div className="p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-5 text-center">
            <h1 className="font-display text-2xl font-semibold text-white">Access Restricted</h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Signed in as <span className="text-slate-200">{user.email}</span>. Only the
              configured portfolio administrator can modify content or view private inquiries.
            </p>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-white/30 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  const needsSeed = !profileInDb || !projectsInDb || !articlesInDb;

  return (
    <main className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <h1 className="font-display text-3xl font-semibold text-white">Studio Admin</h1>
            <p className="text-sm text-slate-400 mt-1">
              Signed in as {user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {needsSeed && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedDatabase}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
              >
                <Database className="w-4 h-4" />
                <span>Initialize Starter Content in Database</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 border border-white/10 hover:border-white/25 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Workspace Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#0E121B] border border-white/[0.08] w-fit"
        >
          {[
            { id: 'articles' as const, label: 'Technical Blog', icon: BookOpen },
            { id: 'projects' as const, label: 'Projects', icon: FolderKanban },
            { id: 'profile' as const, label: 'Profile, Bio & Skills', icon: UserCog },
            { id: 'inbox' as const, label: 'Contact Inbox', icon: Inbox },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setEditingArticle(null);
                  setEditingProject(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ARTICLES */}
        {activeTab === 'articles' && (
          <section className="space-y-6">
            {!editingArticle ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-white">
                    Articles ({articles.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => openArticleEditor(null)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Article</span>
                  </button>
                </div>

                {articles.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] text-sm text-slate-400">
                    No articles in Firestore yet. Click &ldquo;New Article&rdquo; or initialize starter content above.
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0E121B] overflow-hidden">
                    {articles.map((art) => (
                      <div
                        key={art.id}
                        className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <span
                              className={
                                art.published ? 'text-emerald-400 font-medium' : 'text-amber-400 font-medium'
                              }
                            >
                              {art.published ? 'Published' : 'Draft'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{art.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{art.publishedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{art.readingTimeMinutes} min read</span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-white truncate">
                            {art.title}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleToggleArticlePublish(art)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 border border-white/10 hover:border-white/25 rounded-lg"
                          >
                            {art.published ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Unpublish</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Publish</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openArticleEditor(art)}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg"
                          >
                            Edit
                          </button>

                          {confirmDeleteArticleId === art.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleDeleteArticle(art.id)}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteArticleId(null)}
                                className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              aria-label={`Delete ${art.title}`}
                              onClick={() => setConfirmDeleteArticleId(art.id)}
                              className="p-2 text-slate-400 hover:text-rose-400 rounded-lg border border-white/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <form
                onSubmit={handleSaveArticle}
                className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {isNewArticle ? 'Write New Technical Article' : 'Edit Article'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="text-sm text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Title</label>
                    <input
                      type="text"
                      required
                      value={editingArticle.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setEditingArticle((prev) =>
                          prev
                            ? {
                                ...prev,
                                title,
                                slug: isNewArticle ? slugify(title) : prev.slug,
                              }
                            : prev
                        );
                      }}
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">URL Slug</label>
                    <input
                      type="text"
                      required
                      value={editingArticle.slug}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, slug: slugify(e.target.value) } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm font-mono text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Category</label>
                    <select
                      value={editingArticle.category}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, category: e.target.value } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    >
                      {BLOG_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={articleTagsText}
                      onChange={(e) => setArticleTagsText(e.target.value)}
                      placeholder="React.js, TypeScript, REST APIs"
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Publication Date
                    </label>
                    <input
                      type="date"
                      value={editingArticle.publishedDate}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, publishedDate: e.target.value } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Cover Image URL (optional)
                    </label>
                    <input
                      type="text"
                      value={editingArticle.coverImageUrl}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, coverImageUrl: e.target.value } : prev
                        )
                      }
                      placeholder="/src/assets/images/..."
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">Excerpt</label>
                  <textarea
                    rows={2}
                    required
                    value={editingArticle.excerpt}
                    onChange={(e) =>
                      setEditingArticle((prev) =>
                        prev ? { ...prev, excerpt: e.target.value } : prev
                      )
                    }
                    className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-300">
                      Markdown Body ({estimateReadingTime(editingArticle.content)} min read)
                    </label>
                    <button
                      type="button"
                      onClick={() => setPreviewMarkdown((p) => !p)}
                      className="text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD]"
                    >
                      {previewMarkdown ? 'Switch to Markdown Editor' : 'Preview Formatted Article'}
                    </button>
                  </div>

                  {previewMarkdown ? (
                    <div className="p-6 rounded-xl border border-white/10 bg-[#080A0F]">
                      <MarkdownRenderer content={editingArticle.content} />
                    </div>
                  ) : (
                    <textarea
                      rows={14}
                      required
                      value={editingArticle.content}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, content: e.target.value } : prev
                        )
                      }
                      className="w-full p-4 rounded-lg border border-white/10 bg-[#080A0F] text-sm font-mono text-white leading-relaxed"
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={editingArticle.published}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, published: e.target.checked } : prev
                        )
                      }
                      className="rounded border-white/20 bg-[#080A0F]"
                    />
                    <span>Publish immediately</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={editingArticle.featured}
                      onChange={(e) =>
                        setEditingArticle((prev) =>
                          prev ? { ...prev, featured: e.target.checked } : prev
                        )
                      }
                      className="rounded border-white/20 bg-[#080A0F]"
                    />
                    <span>Mark as Featured Article</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{busy ? 'Saving...' : 'Save Article'}</span>
                  </button>
                </div>
              </form>
            )}
          </section>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <section className="space-y-6">
            {!editingProject ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-white">
                    Projects ({projects.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => openProjectEditor(null)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Project</span>
                  </button>
                </div>

                <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0E121B] overflow-hidden">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span
                            className={
                              proj.published ? 'text-emerald-400 font-medium' : 'text-amber-400 font-medium'
                            }
                          >
                            {proj.published ? 'Published' : 'Hidden'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{proj.category}</span>
                          {proj.isSampleTemplate && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Sample Template</span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white truncate">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleToggleProjectPublish(proj)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 border border-white/10 hover:border-white/25 rounded-lg"
                        >
                          {proj.published ? 'Hide' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openProjectEditor(proj)}
                          className="px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg"
                        >
                          Edit
                        </button>
                        {confirmDeleteProjectId === proj.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDeleteProject(proj.id)}
                              className="px-3 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteProjectId(null)}
                              className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete ${proj.title}`}
                            onClick={() => setConfirmDeleteProjectId(proj.id)}
                            className="p-2 text-slate-400 hover:text-rose-400 rounded-lg border border-white/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <form
                onSubmit={handleSaveProject}
                className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {isNewProject ? 'Add Project' : 'Edit Project'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="text-sm text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Project Title</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setEditingProject((prev) =>
                          prev
                            ? {
                                ...prev,
                                title,
                                slug: isNewProject ? slugify(title) : prev.slug,
                              }
                            : prev
                        );
                      }}
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">URL Slug</label>
                    <input
                      type="text"
                      required
                      value={editingProject.slug}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, slug: slugify(e.target.value) } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm font-mono text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, category: e.target.value } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Technologies (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={projectTechText}
                      onChange={(e) => setProjectTechText(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      value={editingProject.githubUrl}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, githubUrl: e.target.value } : prev
                        )
                      }
                      placeholder="https://github.com/..."
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Live Demo URL</label>
                    <input
                      type="url"
                      value={editingProject.liveUrl}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, liveUrl: e.target.value } : prev
                        )
                      }
                      placeholder="https://..."
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Screenshot URL
                    </label>
                    <input
                      type="text"
                      value={editingProject.screenshotUrl}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, screenshotUrl: e.target.value } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Sort Order</label>
                    <input
                      type="number"
                      min={0}
                      max={10000}
                      value={editingProject.sortOrder}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, sortOrder: Number(e.target.value) || 0 } : prev
                        )
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">Short Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={editingProject.summary}
                    onChange={(e) =>
                      setEditingProject((prev) =>
                        prev ? { ...prev, summary: e.target.value } : prev
                      )
                    }
                    className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={projectFeaturesText}
                    onChange={(e) => setProjectFeaturesText(e.target.value)}
                    className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Challenge</label>
                    <textarea
                      rows={4}
                      value={editingProject.challenge}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, challenge: e.target.value } : prev
                        )
                      }
                      className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Implementation
                    </label>
                    <textarea
                      rows={4}
                      value={editingProject.implementation}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, implementation: e.target.value } : prev
                        )
                      }
                      className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">Outcome</label>
                    <textarea
                      rows={4}
                      value={editingProject.outcome}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, outcome: e.target.value } : prev
                        )
                      }
                      className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={editingProject.published}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, published: e.target.checked } : prev
                        )
                      }
                    />
                    <span>Published on portfolio</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={editingProject.isSampleTemplate}
                      onChange={(e) =>
                        setEditingProject((prev) =>
                          prev ? { ...prev, isSampleTemplate: e.target.checked } : prev
                        )
                      }
                    />
                    <span>Mark as Sample Template</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{busy ? 'Saving...' : 'Save Project'}</span>
                </button>
              </form>
            )}
          </section>
        )}

        {/* TAB 3: PROFILE, BIO & SKILLS */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-8"
          >
            <div className="space-y-5">
              <h2 className="font-display text-xl font-semibold text-white">
                Hero &amp; Identity Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.fullName}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    required
                    value={profileDraft.professionalTitle}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, professionalTitle: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-medium text-slate-300">Hero Headline</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.headline}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, headline: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Professional Introduction
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={profileDraft.introBio}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, introBio: e.target.value }))
                    }
                    className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Development Interests Summary
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={profileDraft.interestsSummary}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, interestsSummary: e.target.value }))
                    }
                    className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Profile Image URL
                  </label>
                  <input
                    type="text"
                    value={profileDraft.profileImageUrl}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, profileImageUrl: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    CV Download URL (PDF link)
                  </label>
                  <input
                    type="text"
                    value={profileDraft.cvDownloadUrl}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, cvDownloadUrl: e.target.value }))
                    }
                    placeholder="https://.../gideon-katwa-cv.pdf"
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Availability Label
                  </label>
                  <input
                    type="text"
                    value={profileDraft.availabilityLabel}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, availabilityLabel: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={profileDraft.availabilityEnabled}
                      onChange={(e) =>
                        setProfileDraft((p) => ({
                          ...p,
                          availabilityEnabled: e.target.checked,
                        }))
                      }
                    />
                    <span>Show live availability indicator on homepage</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-5">
              <h2 className="font-display text-xl font-semibold text-white">
                Contact &amp; Social Links
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">Contact Email</label>
                  <input
                    type="email"
                    value={profileDraft.contactEmail}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, contactEmail: e.target.value }))
                    }
                    placeholder="hello@example.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">GitHub URL</label>
                  <input
                    type="url"
                    value={profileDraft.githubUrl}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, githubUrl: e.target.value }))
                    }
                    placeholder="https://github.com/username"
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">LinkedIn URL</label>
                  <input
                    type="url"
                    value={profileDraft.linkedinUrl}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, linkedinUrl: e.target.value }))
                    }
                    placeholder="https://linkedin.com/in/username"
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    WhatsApp Contact URL (optional)
                  </label>
                  <input
                    type="url"
                    value={profileDraft.whatsappUrl}
                    onChange={(e) =>
                      setProfileDraft((p) => ({ ...p, whatsappUrl: e.target.value }))
                    }
                    placeholder="https://wa.me/..."
                    className="w-full h-11 px-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-5">
              <h2 className="font-display text-xl font-semibold text-white">About Me Sections</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(
                  [
                    ['personalIntro', 'Personal Introduction'],
                    ['education', 'Educational Background'],
                    ['experience', 'Professional Experience'],
                    ['careerGoals', 'Career Goals'],
                    ['philosophy', 'Development Philosophy'],
                    ['personalInterests', 'Personal Interests'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-2">
                    <label className="block text-xs font-medium text-slate-300">{label}</label>
                    <textarea
                      rows={3}
                      value={profileDraft.aboutSections[key]}
                      onChange={(e) =>
                        setProfileDraft((p) => ({
                          ...p,
                          aboutSections: { ...p.aboutSections, [key]: e.target.value },
                        }))
                      }
                      className="w-full p-3.5 rounded-lg border border-white/10 bg-[#080A0F] text-sm text-white"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-white">
                  Technical Skill Categories
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setProfileDraft((p) => ({
                      ...p,
                      skillCategories: [
                        ...p.skillCategories,
                        {
                          id: `cat-${Date.now()}`,
                          title: 'New Category',
                          description: 'Describe this skill area.',
                          skills: ['New Skill'],
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 border border-white/10 hover:border-white/25 rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="space-y-4">
                {profileDraft.skillCategories.map((cat, idx) => (
                  <div
                    key={cat.id}
                    className="p-4 rounded-xl border border-white/10 bg-[#080A0F] grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                  >
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="block text-xs text-slate-400">Category Title</label>
                      <input
                        type="text"
                        value={cat.title}
                        onChange={(e) => {
                          const updated = [...profileDraft.skillCategories];
                          updated[idx] = { ...cat, title: e.target.value };
                          setProfileDraft((p) => ({ ...p, skillCategories: updated }));
                        }}
                        className="w-full h-10 px-3 rounded-lg border border-white/10 bg-[#0E121B] text-sm text-white"
                      />
                    </div>
                    <div className="md:col-span-4 space-y-1.5">
                      <label className="block text-xs text-slate-400">Description</label>
                      <input
                        type="text"
                        value={cat.description}
                        onChange={(e) => {
                          const updated = [...profileDraft.skillCategories];
                          updated[idx] = { ...cat, description: e.target.value };
                          setProfileDraft((p) => ({ ...p, skillCategories: updated }));
                        }}
                        className="w-full h-10 px-3 rounded-lg border border-white/10 bg-[#0E121B] text-sm text-white"
                      />
                    </div>
                    <div className="md:col-span-4 space-y-1.5">
                      <label className="block text-xs text-slate-400">Skills (comma-separated)</label>
                      <input
                        type="text"
                        value={cat.skills.join(', ')}
                        onChange={(e) => {
                          const updated = [...profileDraft.skillCategories];
                          updated[idx] = {
                            ...cat,
                            skills: e.target.value.split(',').map((s) => s.trim()),
                          };
                          setProfileDraft((p) => ({ ...p, skillCategories: updated }));
                        }}
                        className="w-full h-10 px-3 rounded-lg border border-white/10 bg-[#0E121B] text-sm text-white"
                      />
                    </div>
                    <div className="md:col-span-1 flex md:justify-end pt-6">
                      <button
                        type="button"
                        aria-label={`Remove ${cat.title}`}
                        onClick={() =>
                          setProfileDraft((p) => ({
                            ...p,
                            skillCategories: p.skillCategories.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-2 text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{busy ? 'Saving Profile...' : 'Save All Profile Changes'}</span>
            </button>
          </form>
        )}

        {/* TAB 4: CONTACT INBOX */}
        {activeTab === 'inbox' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                Contact Inquiries ({messages.length})
              </h2>
              <button
                type="button"
                onClick={() => void loadInbox()}
                className="px-3.5 py-2 text-xs font-medium text-slate-300 border border-white/10 hover:border-white/25 rounded-lg"
              >
                Refresh Inbox
              </button>
            </div>

            {loadingMessages ? (
              <div className="p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] text-sm text-slate-400">
                Loading contact messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="p-8 rounded-2xl border border-white/[0.08] bg-[#0E121B] text-sm text-slate-400">
                No contact inquiries have been received yet.
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-6 rounded-2xl border border-white/[0.08] bg-[#0E121B] space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="text-white font-medium">{msg.senderName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{msg.senderEmail}</span>
                          {msg.createdAtIso && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{msg.createdAtIso.slice(0, 10)}</span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {msg.subject}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`Status for message from ${msg.senderName}`}
                          value={msg.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as ContactStatus;
                            await updateContactMessageStatus(msg.id, nextStatus);
                            setMessages((prev) =>
                              prev.map((m) => (m.id === msg.id ? { ...m, status: nextStatus } : m))
                            );
                          }}
                          className="h-9 px-3 rounded-lg border border-white/10 bg-[#080A0F] text-xs text-slate-200"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>

                        {confirmDeleteMessageId === msg.id ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteContactMessage(msg.id);
                              setMessages((prev) => prev.filter((m) => m.id !== msg.id));
                              setConfirmDeleteMessageId(null);
                            }}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-rose-600 rounded-lg"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            aria-label="Delete message"
                            onClick={() => setConfirmDeleteMessageId(msg.id)}
                            className="p-2 text-slate-400 hover:text-rose-400 border border-white/10 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
