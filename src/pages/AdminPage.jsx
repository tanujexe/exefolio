import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  User,
  Wrench,
  GraduationCap,
  Briefcase,
  FolderKanban,
  FileText,
  Mail,
  LogOut,
  ShieldAlert,
  RefreshCw,
  ArrowLeft,
  Lock,
  Loader2,
  Activity,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSEO } from '../hooks/useSEO';
import {
  getPortfolioDoc,
  listCollection,
  fetchRealtimeCountersSnapshot,
} from '../services/cmsService';
import { AdminOverview } from '../components/admin/AdminOverview';
import {
  HeroSettingsEditor,
  AboutSocialEditor,
  SkillsManager,
  EducationManager,
  ExperienceManager,
  ActivityBentoEditor,
} from '../components/admin/AdminSectionsEditor';
import AdminProjectsManager from '../components/admin/AdminProjectsManager';
import AdminBlogsManager from '../components/admin/AdminBlogsManager';
import AdminContactsManager from '../components/admin/AdminContactsManager';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hero', label: 'Hero & Settings', icon: Sparkles },
  { id: 'about', label: 'About & Social', icon: User },
  { id: 'activity', label: 'Activity & Proof', icon: Activity },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'blogs', label: 'Blog', icon: FileText },
  { id: 'contacts', label: 'Messages', icon: Mail },
];

export default function AdminPage() {
  useSEO({
    title: 'Portal',
    description: 'Private portfolio management portal.',
    noindex: true,
  });

  const { user, isAdmin, loading, signIn, signOut, refreshClaims } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [checkingClaims, setCheckingClaims] = useState(false);

  // CMS data state
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [heroData, setHeroData] = useState(null);
  const [aboutData, setAboutData] = useState(null);
  const [socialData, setSocialData] = useState(null);
  const [settingsData, setSettingsData] = useState(null);
  const [activityData, setActivityData] = useState(null);
  const [skills, setSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [counters, setCounters] = useState({ siteVisits: 0, blogViews: {} });

  const loadAll = useCallback(async () => {
    if (!user || !isAdmin) return;
    setDataLoading(true);
    setDataError('');
    try {
      const [
        heroDoc,
        aboutDoc,
        socialDoc,
        settingsDoc,
        activityDoc,
        skillsList,
        eduList,
        expList,
        projList,
        blogList,
        contactList,
      ] = await Promise.all([
        getPortfolioDoc('hero'),
        getPortfolioDoc('about'),
        getPortfolioDoc('socialLinks'),
        getPortfolioDoc('settings'),
        getPortfolioDoc('activity'),
        listCollection('skills', { orderField: 'order', dir: 'asc' }),
        listCollection('education', { orderField: 'order', dir: 'asc' }),
        listCollection('experience', { orderField: 'order', dir: 'asc' }),
        listCollection('projects', { orderField: 'order', dir: 'asc' }),
        listCollection('blogs', { orderField: 'date', dir: 'desc' }),
        listCollection('contacts', { orderField: 'createdAt', dir: 'desc' }),
      ]);
      const blogKeys = (blogList || []).flatMap((b) => [b.slug, b.id].filter(Boolean));
      const rtdbSnapshot = await fetchRealtimeCountersSnapshot(blogKeys);
      setHeroData(heroDoc);
      setAboutData(aboutDoc);
      setSocialData(socialDoc);
      setSettingsData(settingsDoc);
      setActivityData(activityDoc);
      setSkills(skillsList || []);
      setEducation(eduList || []);
      setExperiences(expList || []);
      setProjects(projList || []);
      setBlogs(blogList || []);
      setContacts(contactList || []);
      setCounters(rtdbSnapshot || { siteVisits: 0, blogViews: {} });
    } catch (err) {
      setDataError(
        err?.message ||
          'Could not read Firestore. Make sure Cloud Firestore is enabled and firestore.rules are deployed.'
      );
    } finally {
      setDataLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (user && isAdmin) {
      loadAll();
    }
  }, [user, isAdmin, loadAll]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setAuthError(err?.message || 'Sign-in failed. Check your email and password.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleRefreshClaims = async () => {
    setCheckingClaims(true);
    try {
      await refreshClaims();
    } finally {
      setCheckingClaims(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-white/60" />
      </div>
    );
  }

  // 1. Unauthenticated login screen
  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/70">
              <Lock className="w-3.5 h-3.5" /> Admin CMS
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Portfolio
            </Link>
          </div>

          <div>
            <h1 className="font-heading text-2xl font-bold text-white">Sign in to Dashboard</h1>
            <p className="text-sm text-white/55 mt-1">
              Authorized administrators only. Secured by Firebase Auth & custom claims.
            </p>
          </div>

          {authError && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30"
              />
            </div>
            <button
              type="submit"
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 disabled:opacity-50"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. Authenticated without admin: true custom claim
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3 text-amber-300">
            <ShieldAlert className="w-6 h-6 shrink-0" />
            <h1 className="font-heading text-xl font-bold">Admin Authorization Required</h1>
          </div>
          <p className="text-sm text-white/75 leading-relaxed">
            Signed in as <span className="font-mono text-white">{user.email}</span>, but this
            account does not yet have the <code className="px-1.5 py-0.5 rounded bg-white/10">admin: true</code>{' '}
            custom claim required by Firestore security rules.
          </p>
          <div className="rounded-xl bg-black/50 border border-white/10 p-4 text-xs text-white/70 font-mono space-y-1">
            <p className="text-white/40"># Run locally with your service account key:</p>
            <p>node scripts/set-admin-claim.mjs {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRefreshClaims}
              disabled={checkingClaims}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${checkingClaims ? 'animate-spin' : ''}`} />
              Refresh Claims
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-xs text-white/80 hover:text-white"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = contacts.filter((c) => (c.status || 'unread') === 'unread').length;

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-black text-white overflow-x-clip">
      <header className="sticky top-0 z-30 shrink-0 border-b border-white/10 bg-black/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/25 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden min-[380px]:inline">Live Site</span>
            </Link>
            <span className="font-heading font-semibold text-sm sm:text-base text-white truncate">
              Portfolio CMS
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={loadAll}
              disabled={dataLoading}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-white/10 text-xs text-white/70 hover:text-white"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync</span>
            </button>
            <span className="hidden md:inline text-xs text-white/45 font-mono">{user.email}</span>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden min-[400px]:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 lg:min-h-0 max-w-7xl w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Section: Fixed Sidebar on Desktop / Horizontal Tabs on Mobile */}
        <aside className="lg:col-span-3 min-w-0 pt-4 lg:py-6 lg:border-r lg:border-white/10 lg:pr-6 lg:overflow-y-auto">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-3 lg:pb-0 border-b border-white/10 lg:border-b-0 -mx-4 px-4 lg:mx-0 lg:px-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-black font-semibold'
                      : 'text-white/65 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {tab.label}
                  </span>
                  {tab.id === 'contacts' && unreadCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        active ? 'bg-black text-white' : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Section: Independently Scrollable Workspace on Desktop */}
        <main className="lg:col-span-9 min-w-0 pb-8 lg:py-6 lg:overflow-y-auto lg:pr-2 space-y-6">
          {dataError && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              {dataError}
            </div>
          )}

          {activeTab === 'overview' && (
            <AdminOverview
              siteVisits={counters.siteVisits}
              blogViews={counters.blogViews}
              blogs={blogs}
              projects={projects}
              contacts={contacts}
              onSeeded={loadAll}
            />
          )}

          {activeTab === 'hero' && (
            <HeroSettingsEditor
              heroData={heroData}
              settingsData={settingsData}
              onSaved={loadAll}
            />
          )}

          {activeTab === 'about' && (
            <AboutSocialEditor
              aboutData={aboutData}
              socialData={socialData}
              onSaved={loadAll}
            />
          )}

          {activeTab === 'activity' && (
            <ActivityBentoEditor activityData={activityData} onSaved={loadAll} />
          )}

          {activeTab === 'skills' && (
            <SkillsManager skills={skills} onSaved={loadAll} />
          )}

          {activeTab === 'education' && (
            <EducationManager education={education} onSaved={loadAll} />
          )}

          {activeTab === 'experience' && (
            <ExperienceManager experiences={experiences} onSaved={loadAll} />
          )}

          {activeTab === 'projects' && (
            <AdminProjectsManager projects={projects} onSaved={loadAll} />
          )}

          {activeTab === 'blogs' && (
            <AdminBlogsManager
              blogs={blogs}
              blogViews={counters.blogViews}
              onSaved={loadAll}
            />
          )}

          {activeTab === 'contacts' && (
            <AdminContactsManager contacts={contacts} onSaved={loadAll} />
          )}
        </main>
      </div>
    </div>
  );
}
