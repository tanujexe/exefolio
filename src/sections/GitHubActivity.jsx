import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { ArrowUpRight, RefreshCw, AlertCircle } from 'lucide-react';
import { GithubIcon } from '../components/ui/Icons';

const LEVEL_CLASSES = {
  NONE: 'bg-zinc-200/80 dark:bg-[#161b22]',
  FIRST_QUARTILE: 'bg-[#9be9a8] dark:bg-[#0e4429]',
  SECOND_QUARTILE: 'bg-[#40c463] dark:bg-[#006d32]',
  THIRD_QUARTILE: 'bg-[#30a14e] dark:bg-[#26a641]',
  FOURTH_QUARTILE: 'bg-[#216e39] dark:bg-[#39d353]',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDayTooltip(day) {
  if (!day?.date) return '';
  const d = new Date(`${day.date}T00:00:00`);
  const formatted = Number.isNaN(d.getTime())
    ? day.date
    : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const count = day.contributionCount ?? 0;
  return `${count} ${count === 1 ? 'contribution' : 'contributions'} on ${formatted}`;
}

export function GitHubActivity() {
  const [total, setTotal] = useState(0);
  const [weeks, setWeeks] = useState([]);
  const [profileUrl, setProfileUrl] = useState('https://github.com/tanujexe');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hoveredDay, setHoveredDay] = useState(null);
  const scrollContainerRef = useRef(null);

  const fetchCalendar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/github-activity');
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not load GitHub contributions.');
      }
      if (data?.profileUrl) setProfileUrl(data.profileUrl);
      setTotal(typeof data?.totalContributions === 'number' ? data.totalContributions : 0);
      setWeeks(Array.isArray(data?.weeks) ? data.weeks : []);
    } catch (err) {
      setError(err?.message || 'Unable to reach GitHub activity endpoint.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  useEffect(() => {
    if (!loading && weeks.length > 0 && scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
    }
  }, [loading, weeks.length]);

  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = -1;
    weeks.forEach((week, wIdx) => {
      const firstDay = week?.contributionDays?.[0];
      if (!firstDay?.date) return;
      const month = new Date(`${firstDay.date}T00:00:00`).getMonth();
      if (month !== lastMonth) {
        // Avoid overlapping month labels on the very first 1-2 columns
        if (labels.length === 0 || wIdx - labels[labels.length - 1].weekIndex >= 3) {
          labels.push({ weekIndex: wIdx, label: MONTH_NAMES[month] });
          lastMonth = month;
        }
      }
    });
    return labels;
  }, [weeks]);

  return (
    <section id="github-activity" className="py-6 space-y-4">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex items-center gap-2 sm:gap-2.5 flex-1 min-w-[220px]">
          <GithubIcon className="w-5 h-5 text-zinc-900 dark:text-white shrink-0" />
          <h2 className="text-base sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white font-display leading-snug sm:truncate">
            {loading
              ? 'GitHub Contributions'
              : `${total.toLocaleString()} contributions in the last year`}
          </h2>
          <span
            title="Live from GitHub"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span>Live</span>
          </span>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1 hidden sm:block" />
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-sans font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white inline-flex items-center gap-1 transition-colors shrink-0 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/60"
        >
          <span>@tanujexe</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      {/* Contribution Heatmap Card */}
      <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 p-3.5 sm:p-5 shadow-xs">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-3 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-24 w-full rounded-xl bg-zinc-200/70 dark:bg-zinc-900" />
          </div>
        ) : error ? (
          <div className="py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={fetchCalendar}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-medium transition cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Scrollable Calendar Grid on small screens, full-width fluid grid on md+ */}
            <div
              ref={scrollContainerRef}
              className="overflow-x-auto pb-1.5 md:overflow-visible md:pb-0"
            >
              <div className="min-w-[660px] md:min-w-0 w-full">
                {/* Month Labels Row */}
                <div className="relative h-4 mb-1 ml-8 text-[10px] font-sans text-zinc-500 dark:text-zinc-400">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.weekIndex}`}
                      className="absolute top-0 whitespace-nowrap"
                      style={{
                        left: weeks.length > 0 ? `${(m.weekIndex / weeks.length) * 100}%` : 0,
                      }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* Day Labels + 53-Week Grid */}
                <div className="flex items-stretch gap-2">
                  {/* Mon / Wed / Fri Labels */}
                  <div className="grid grid-rows-7 gap-[2px] sm:gap-[3px] text-[10px] font-sans text-zinc-500 dark:text-zinc-400 select-none w-6 shrink-0 items-center leading-none">
                    <span />
                    <span>Mon</span>
                    <span />
                    <span>Wed</span>
                    <span />
                    <span>Fri</span>
                    <span />
                  </div>

                  {/* Weeks */}
                  <div className="flex-1 grid grid-flow-col auto-cols-fr gap-[2px] sm:gap-[3px]">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[2px] sm:gap-[3px]">
                        {(week.contributionDays || []).map((day) => {
                          const cls = LEVEL_CLASSES[day.contributionLevel] || LEVEL_CLASSES.NONE;
                          const tip = formatDayTooltip(day);
                          return (
                            <button
                              key={day.date}
                              type="button"
                              title={tip}
                              aria-label={tip}
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              onClick={() => setHoveredDay(day)}
                              className={`w-full aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-zinc-400 dark:hover:ring-white/60 focus:outline-none ${cls}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legend + Interactive Hover Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-[11px] font-sans text-zinc-500 dark:text-zinc-400">
              <span className="truncate">
                {hoveredDay
                  ? formatDayTooltip(hoveredDay)
                  : 'Hover or tap any square to see daily contributions'}
              </span>

              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                <span>Less</span>
                <span className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES.NONE}`} />
                <span className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES.FIRST_QUARTILE}`} />
                <span className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES.SECOND_QUARTILE}`} />
                <span className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES.THIRD_QUARTILE}`} />
                <span className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES.FOURTH_QUARTILE}`} />
                <span>More</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
