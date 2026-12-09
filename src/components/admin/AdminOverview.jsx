import React from 'react';
import {
  Eye,
  BookOpen,
  FolderGit2,
  Mail,
  TrendingUp,
} from 'lucide-react';

export function AdminOverview({
  siteVisits,
  blogViews,
  blogs,
  projects,
  contacts,
}) {

  const publishedBlogs = blogs.filter((b) => b.published).length;
  const unreadContacts = contacts.filter((c) => c.status === 'unread').length;
  const totalBlogViews = Object.values(blogViews || {}).reduce(
    (sum, val) => sum + (typeof val === 'number' ? val : 0),
    0
  );

  const topBlogs = blogs.slice(0, 6).map((b) => ({
    title: b.title,
    views:
      (b.slug ? blogViews[b.slug] : undefined) ??
      (b.id ? blogViews[b.id] : undefined) ??
      b.views ??
      0,
  }));
  const maxViews = Math.max(1, ...topBlogs.map((b) => b.views));

  const statCards = [
    { label: 'Total Website Visits', value: siteVisits.toLocaleString(), icon: Eye, accent: 'text-emerald-500' },
    { label: 'Total Blog Views', value: totalBlogViews.toLocaleString(), icon: TrendingUp, accent: 'text-sky-500' },
    { label: 'Published Blogs', value: `${publishedBlogs} / ${blogs.length}`, icon: BookOpen, accent: 'text-amber-500' },
    { label: 'Total Projects', value: projects.length, icon: FolderGit2, accent: 'text-indigo-500' },
    { label: 'Unread Messages', value: `${unreadContacts} / ${contacts.length}`, icon: Mail, accent: 'text-rose-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="p-3.5 sm:p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 space-y-2 min-w-0"
            >
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="truncate">{card.label}</span>
                <Icon className={`w-4 h-4 shrink-0 ${card.accent}`} />
              </div>
              <div className="text-2xl font-bold font-display text-zinc-950 dark:text-white">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Chart + Recent Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 space-y-4">
          <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display">
            Blog Views Breakdown
          </h3>
          {topBlogs.length === 0 ? (
            <p className="text-xs text-zinc-500">No blog posts yet.</p>
          ) : (
            <div className="space-y-3">
              {topBlogs.map((b) => (
                <div key={b.title} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-800 dark:text-zinc-200 font-medium truncate pr-2">
                      {b.title}
                    </span>
                    <span className="text-zinc-500 shrink-0">{b.views} views</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${Math.max(4, Math.round((b.views / maxViews) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 space-y-4">
          <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display">
            Recent Contact Activity
          </h3>
          {contacts.length === 0 ? (
            <p className="text-xs text-zinc-500">No messages received yet.</p>
          ) : (
            <div className="space-y-2.5">
              {contacts.slice(0, 5).map((msg) => (
                <div
                  key={msg.id}
                  className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black/60 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                      {msg.name} &bull; <span className="font-normal text-zinc-500">{msg.email}</span>
                    </div>
                    <div className="text-[11px] text-zinc-500 truncate">{msg.subject || msg.message}</div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                      msg.status === 'unread'
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {msg.status || 'unread'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
