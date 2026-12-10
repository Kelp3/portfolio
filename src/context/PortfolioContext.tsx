import { onAuthStateChanged, User } from 'firebase/auth';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_ARTICLES, DEFAULT_PROFILE, DEFAULT_PROJECTS } from '../data/defaultPortfolioData';
import { auth, testConnection } from '../lib/firebase';
import { fetchArticles, fetchProjects, fetchSiteProfile } from '../lib/portfolioService';
import { ArticleItem, ProjectItem, SiteProfile } from '../types/portfolio';

const ADMIN_EMAIL = 'kelpikl30@gmail.com';

interface PortfolioContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  profile: SiteProfile;
  projects: ProjectItem[];
  articles: ArticleItem[];
  profileInDb: boolean;
  projectsInDb: boolean;
  articlesInDb: boolean;
  loading: boolean;
  error: string | null;
  refreshAll: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [articles, setArticles] = useState<ArticleItem[]>(DEFAULT_ARTICLES);
  const [profileInDb, setProfileInDb] = useState(false);
  const [projectsInDb, setProjectsInDb] = useState(false);
  const [articlesInDb, setArticlesInDb] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL
  );

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, projectsRes, articlesRes] = await Promise.all([
        fetchSiteProfile(),
        fetchProjects(isAdmin),
        fetchArticles(isAdmin),
      ]);
      setProfile(profileRes.profile);
      setProfileInDb(profileRes.existsInDb);
      setProjects(projectsRes.items);
      setProjectsInDb(projectsRes.fromDatabase);
      setArticles(articlesRes.items);
      setArticlesInDb(articlesRes.fromDatabase);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load portfolio content.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authReady) return;
    void refreshAll();
  }, [authReady, refreshAll]);

  return (
    <PortfolioContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        profile,
        projects,
        articles,
        profileInDb,
        projectsInDb,
        articlesInDb,
        loading,
        error,
        refreshAll,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
