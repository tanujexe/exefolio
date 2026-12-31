import { useState, useEffect } from 'react';
import {
  getPortfolioDoc,
  listCollection,
  getPublishedBlogBySlug,
  getProjectBySlug,
} from '../services/cmsService';
import { isFirebaseConfigured } from '../lib/firebase';
import { personalInfo } from '../data/personalInfo';
import { projects as localProjects } from '../data/projects';
import { experiences as localExperiences } from '../data/experience';
import { techStackCategories as localSkillCategories } from '../data/skills';
import { technicalNotes as localBlogs } from '../data/technicalNotes';

const memoryCache = new Map();

if (typeof window !== 'undefined') {
  window.addEventListener('cms-updated', () => {
    memoryCache.clear();
  });
}

function useFirestoreDoc(docId, fallback) {
  const cacheKey = `doc:${docId}`;
  const [data, setData] = useState(
    () => memoryCache.get(cacheKey) ?? (isFirebaseConfigured ? {} : fallback)
  );
  const [loading, setLoading] = useState(!memoryCache.has(cacheKey));

  useEffect(() => {
    let active = true;
    const load = () => {
      getPortfolioDoc(docId)
        .then((res) => {
          if (!active) return;
          if (res) {
            memoryCache.set(cacheKey, res);
            setData(res);
          } else if (!isFirebaseConfigured) {
            setData(fallback);
          } else {
            setData({});
          }
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoading(false);
        });
    };
    load();
    window.addEventListener('cms-updated', load);
    return () => {
      active = false;
      window.removeEventListener('cms-updated', load);
    };
  }, [docId]);

  return { data, loading };
}

function useFirestoreList(name, options, fallback) {
  const cacheKey = `list:${name}:${options.onlyPublished ? 'pub' : 'all'}`;
  const [data, setData] = useState(
    () => memoryCache.get(cacheKey) ?? (isFirebaseConfigured ? [] : fallback)
  );
  const [loading, setLoading] = useState(!memoryCache.has(cacheKey));

  useEffect(() => {
    let active = true;
    const load = () => {
      listCollection(name, options)
        .then((res) => {
          if (!active || !Array.isArray(res)) return;
          memoryCache.set(cacheKey, res);
          setData(res);
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoading(false);
        });
    };
    load();
    window.addEventListener('cms-updated', load);
    return () => {
      active = false;
      window.removeEventListener('cms-updated', load);
    };
  }, [name, options.onlyPublished]);

  return { data, loading };
}

export function useHeroData() {
  return useFirestoreDoc('hero', {
    heading: personalInfo.tagline,
    name: personalInfo.name,
    headline: personalInfo.headline,
    shortIntro: personalInfo.tagline,
    bio: personalInfo.bio,
    profileImage: '/avatar.png',
    resumeUrl: personalInfo.resumeUrl,
    resumePdfUrl: personalInfo.resumePdfUrl,
    availabilityStatus: personalInfo.status,
    location: personalInfo.location,
  });
}

export function useAboutData() {
  return useFirestoreDoc('about', {
    heading: 'about',
    introduction: personalInfo.tagline,
    description: personalInfo.bio,
    profileImage: 'https://media1.tenor.com/m/tZjlOSqDtmEAAAAC/ackerman-levi-rage.gif',
    highlights: [],
    stats: personalInfo.stats || [],
    location: personalInfo.location,
  });
}

export function useSocialLinks() {
  return useFirestoreDoc('socialLinks', {
    github: personalInfo.github,
    linkedin: personalInfo.linkedin,
    instagram: personalInfo.instagram,
    email: personalInfo.email,
    phone: personalInfo.phone,
  });
}

export function useSettingsData() {
  return useFirestoreDoc('settings', {
    siteTitle: `${personalInfo.name} — Portfolio`,
    siteDescription: personalInfo.bio,
    showSiteCounter: true,
    showBlogViews: true,
    footerTagline: '',
  });
}

export function useActivityData() {
  return useFirestoreDoc('activity', {
    statusText: 'Building creatokite.in & AI',
    statusActive: true,
    bookTitle: 'Zero to One',
    bookAuthor: 'Peter Thiel',
    bookBadge: '0 → 1',
    bookCoverUrl: '/zero-to-one-cover.png',
    locationLabel: 'Gwalior, India',
    timezoneLabel: 'IST',
    musicTitle: 'Kaahe Mose',
    musicArtist: 'Garvit - Priyansh • Spotify',
    musicUrl: 'https://open.spotify.com/search/Kaahe%20Mose%20Garvit%20Priyansh',
    musicCoverUrl: '/music-kaahe-mose.jpg',
    upcomingBadge: 'In Stealth',
    upcomingBannerText: 'launching soon',
    upcomingTitle: '(some thing special )',
    upcomingDescription: 'Next-level design currently will going to engineer...(just kidding)',
    learningTitle: 'Learning System Design & Architecture',
    learningDescription:
      'Deep-diving into high-throughput distributed contracts, Redis caching & scalable backend services.',
    learningGifUrl: '/bongo-cat.gif',
    quotes: [
      'The most contrarian thing of all is not to oppose the crowd, but to think for yourself.',
      "Every moment in business happens only once. The next Bill Gates will not build an operating system. If you are copying these people, you aren't learning from them.",
      'Zero to one: Creating something new takes us from 0 to 1; copying things takes us from 1 to n.',
      'Monopoly is the condition of every successful business. All happy companies are different; each one earns a monopoly by solving a unique problem.',
    ],
  });
}

export function useSkillsData() {
  const flatFallback = localSkillCategories.flatMap((cat) =>
    cat.skills.map((s, idx) => ({
      id: `${cat.id}-${idx}`,
      name: s.name,
      category: cat.category,
      level: s.level,
      active: true,
      order: idx,
    }))
  );
  const { data, loading } = useFirestoreList(
    'skills',
    { orderField: 'order', dir: 'asc' },
    flatFallback
  );
  return {
    data: data.filter((s) => s.active !== false),
    loading,
  };
}

export function useEducationData() {
  const eduFallback = [
    {
      id: 'mits-gwalior',
      institution: personalInfo.education.institution,
      degree: personalInfo.education.degree,
      field: 'Artificial Intelligence',
      startDate: '2024',
      endDate: '2028',
      currentlyStudying: true,
      grade: personalInfo.education.cgpa,
      description: `${personalInfo.education.status} · ${personalInfo.education.focus}`,
    },
  ];
  return useFirestoreList('education', { orderField: 'order', dir: 'asc' }, eduFallback);
}

export function useExperienceData() {
  return useFirestoreList(
    'experience',
    { orderField: 'order', dir: 'asc' },
    localExperiences
  );
}

export function useProjectsData() {
  return useFirestoreList(
    'projects',
    { orderField: 'order', dir: 'asc', onlyPublished: true },
    localProjects
  );
}

export function useProjectBySlugData(slug) {
  const fallback = isFirebaseConfigured
    ? null
    : localProjects.find((p) => p.slug === slug) || null;
  const [project, setProject] = useState(fallback);
  const [loading, setLoading] = useState(isFirebaseConfigured ? true : !fallback);

  useEffect(() => {
    let active = true;
    if (!slug) return;
    getProjectBySlug(slug, false)
      .then((res) => {
        if (active) setProject(res || null);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { project, loading };
}

export function useBlogsData() {
  return useFirestoreList(
    'blogs',
    { orderField: 'date', dir: 'desc', onlyPublished: true },
    localBlogs
  );
}

export function useBlogPostData(slug) {
  const fallback = isFirebaseConfigured
    ? null
    : localBlogs.find((b) => b.id === slug || b.slug === slug) || null;
  const [post, setPost] = useState(fallback);
  const [loading, setLoading] = useState(isFirebaseConfigured ? true : !fallback);

  useEffect(() => {
    let active = true;
    if (!slug) return;
    getPublishedBlogBySlug(slug)
      .then((res) => {
        if (active) setPost(res || null);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { post, loading };
}
