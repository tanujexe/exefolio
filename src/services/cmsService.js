import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { ref, get } from 'firebase/database';
import { firestore, db, isFirebaseConfigured } from '../lib/firebase';
import { personalInfo } from '../data/personalInfo';
import { techStackCategories } from '../data/skills';
import { experiences } from '../data/experience';
import { projects as seedProjects } from '../data/projects';
import { technicalNotes as seedBlogs } from '../data/technicalNotes';

function notifyCMSUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cms-updated'));
  }
}

function ensureFirestore() {
  if (!isFirebaseConfigured || !firestore) {
    throw new Error('Firestore is not configured.');
  }
  return firestore;
}

// ==========================================
// PORTFOLIO SINGLETON DOCS (hero, about, socialLinks, settings)
// ==========================================
export async function getPortfolioDoc(docId) {
  if (!isFirebaseConfigured || !firestore) return null;
  const snap = await getDoc(doc(firestore, 'portfolio', docId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function savePortfolioDoc(docId, data) {
  const fs = ensureFirestore();
  await setDoc(
    doc(fs, 'portfolio', docId),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  );
  notifyCMSUpdated();
}

// ==========================================
// GENERIC COLLECTION CRUD (skills, education, experience, projects, blogs)
// ==========================================
export async function listCollection(name, { orderField = 'order', dir = 'asc', onlyPublished = false } = {}) {
  if (!isFirebaseConfigured || !firestore) return null;
  try {
    const colRef = collection(firestore, name);
    const constraints = [];
    if (onlyPublished) {
      constraints.push(where('published', '==', true));
    }
    if (orderField) {
      constraints.push(orderBy(orderField, dir));
    }
    const q = constraints.length ? query(colRef, ...constraints) : colRef;
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    // Fallback to unordered fetch if composite index is still building
    const snap = await getDocs(collection(firestore, name));
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const filtered = onlyPublished ? rows.filter((r) => r.published === true) : rows;
    if (orderField) {
      filtered.sort((a, b) => {
        const av = a[orderField] ?? 0;
        const bv = b[orderField] ?? 0;
        return dir === 'desc' ? (bv > av ? 1 : -1) : (av > bv ? 1 : -1);
      });
    }
    return filtered;
  }
}

export async function upsertCollectionItem(name, id, data) {
  const fs = ensureFirestore();
  if (id) {
    await setDoc(
      doc(fs, name, id),
      { ...data, updatedAt: serverTimestamp() },
      { merge: true }
    );
    notifyCMSUpdated();
    return id;
  }
  const created = await addDoc(collection(fs, name), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  notifyCMSUpdated();
  return created.id;
}

export async function deleteCollectionItem(name, id) {
  const fs = ensureFirestore();
  await deleteDoc(doc(fs, name, id));
  notifyCMSUpdated();
}

// ==========================================
// BLOGS (by slug & publish toggle)
// ==========================================
export async function getPublishedBlogBySlug(slug) {
  if (!isFirebaseConfigured || !firestore || !slug) return null;
  try {
    const q = query(
      collection(firestore, 'blogs'),
      where('slug', '==', slug),
      where('published', '==', true)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const d = snap.docs[0];
      return { id: d.id, ...d.data() };
    }
  } catch {
    // Fall through to doc id lookup
  }
  const byId = await getDoc(doc(firestore, 'blogs', slug));
  if (byId.exists() && byId.data().published === true) {
    return { id: byId.id, ...byId.data() };
  }
  return null;
}

export async function getProjectBySlug(slug, includeDrafts = false) {
  if (!isFirebaseConfigured || !firestore || !slug) return null;
  try {
    const constraints = [where('slug', '==', slug)];
    if (!includeDrafts) constraints.push(where('published', '==', true));
    const snap = await getDocs(query(collection(firestore, 'projects'), ...constraints));
    if (!snap.empty) {
      const d = snap.docs[0];
      return { id: d.id, ...d.data() };
    }
  } catch {
    // Fallback
  }
  return null;
}

// ==========================================
// CONTACTS (Public create, Admin read/update/delete)
// ==========================================
export async function createContactMessage({ name, email, subject, message }) {
  if (!isFirebaseConfigured || !firestore) return null;
  return await addDoc(collection(firestore, 'contacts'), {
    name: String(name || '').trim().slice(0, 120),
    email: String(email || '').trim().slice(0, 160),
    subject: String(subject || 'Portfolio Inquiry').trim().slice(0, 200),
    message: String(message || '').trim().slice(0, 5000),
    status: 'unread',
    createdAt: serverTimestamp(),
  });
}

export async function updateContactStatus(id, status) {
  const fs = ensureFirestore();
  await updateDoc(doc(fs, 'contacts', id), { status, updatedAt: serverTimestamp() });
}

// ==========================================
// REALTIME DATABASE ANALYTICS READER (Admin Overview)
// ==========================================
export async function fetchRealtimeCountersSnapshot(blogKeys = []) {
  if (!isFirebaseConfigured || !db) return { siteVisits: 0, blogViews: {} };
  let siteVisits = 0;
  let blogViews = {};

  try {
    const visitSnap = await get(ref(db, 'counters/siteVisits'));
    if (typeof visitSnap.val() === 'number') siteVisits = visitSnap.val();
  } catch {
    // ignore
  }

  try {
    const blogsSnap = await get(ref(db, 'counters/blogs'));
    if (blogsSnap.val() && typeof blogsSnap.val() === 'object') {
      blogViews = blogsSnap.val();
    }
  } catch {
    // Fallback: read each blog key individually (publicly readable)
    const entries = await Promise.all(
      blogKeys.map(async (k) => {
        try {
          const s = await get(ref(db, `counters/blogs/${k}`));
          return [k, typeof s.val() === 'number' ? s.val() : 0];
        } catch {
          return [k, 0];
        }
      })
    );
    blogViews = Object.fromEntries(entries);
  }

  return { siteVisits, blogViews };
}

// ==========================================
// ONE-TIME IDEMPOTENT SEED FROM EXISTING DATA
// ==========================================
export async function seedPortfolioFromLocalData() {
  const fs = ensureFirestore();
  const batch = writeBatch(fs);

  batch.set(
    doc(fs, 'portfolio', 'hero'),
    {
      heading: personalInfo.name,
      name: personalInfo.name,
      handle: personalInfo.handle,
      title: 'B.Tech AI Student • Full-Stack Builder',
      shortIntro: personalInfo.tagline,
      description: personalInfo.bio,
      availability: personalInfo.status,
      resumeUrl: personalInfo.resumeUrl,
      primaryCtaText: 'Contact',
      primaryCtaLink: '/contact',
      secondaryCtaText: 'View Résumé',
      secondaryCtaLink: personalInfo.resumeUrl,
      profileImage: '/tanuj-photo.png',
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  batch.set(
    doc(fs, 'portfolio', 'about'),
    {
      heading: 'about',
      introduction:
        "i'm an AI engineering student, full-stack developer, and problem solver obsessed with building fast, reliable software.",
      description: personalInfo.bio,
      profileImage: '/tanuj-editorial.jpg',
      gifUrl: 'https://media1.tenor.com/m/tZjlOSqDtmEAAAAC/ackerman-levi-rage.gif',
      highlights: (personalInfo.stats || []).map((s) => `${s.label}: ${s.value}`),
      stats: personalInfo.stats || [],
      location: personalInfo.location,
      relocation: personalInfo.relocation,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  batch.set(
    doc(fs, 'portfolio', 'socialLinks'),
    {
      email: personalInfo.email,
      phone: personalInfo.phone,
      github: personalInfo.github,
      githubUsername: personalInfo.githubUsername,
      linkedin: personalInfo.linkedin,
      instagram: personalInfo.instagram,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  batch.set(
    doc(fs, 'portfolio', 'settings'),
    {
      siteTitle: 'Tanuj Agrawal — AI Engineering Student & Full-Stack Developer',
      metaDescription: personalInfo.tagline,
      showSiteCounter: true,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // Seed Skills
  let skillOrder = 1;
  techStackCategories.forEach((cat) => {
    cat.skills.forEach((sk) => {
      const id = `${cat.id}-${sk.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      batch.set(
        doc(fs, 'skills', id),
        {
          name: sk.name,
          category: cat.category,
          level: sk.level,
          type: sk.type,
          icon: '',
          order: skillOrder++,
          active: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    });
  });

  // Seed Education
  batch.set(
    doc(fs, 'education', 'mits-gwalior'),
    {
      institution: personalInfo.education.institution,
      degree: personalInfo.education.degree,
      field: 'Artificial Intelligence',
      startDate: '2025',
      endDate: '2029',
      currentlyStudying: true,
      semester: personalInfo.education.semester,
      grade: personalInfo.education.cgpa,
      location: personalInfo.education.location,
      logo: '/mits-logo.png',
      description: `Currently in ${personalInfo.education.semester} • First Year CGPA: ${personalInfo.education.cgpa}`,
      coursework: personalInfo.education.coursework,
      order: 1,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // Seed Experience
  experiences.forEach((exp, idx) => {
    batch.set(
      doc(fs, 'experience', exp.id),
      {
        company: exp.company,
        role: exp.role,
        employmentType: 'Full-Stack / Agency',
        startDate: 'Nov 2025',
        endDate: 'Present',
        currentlyWorking: exp.status === 'Working',
        period: exp.period,
        location: exp.location,
        link: exp.link,
        highlight: exp.highlight,
        description: exp.description,
        bullets: exp.bullets || [],
        technologies: exp.technologies || [],
        logoUrl: '/creatokite-logo.png',
        order: idx + 1,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  });

  // Seed Projects
  seedProjects.forEach((proj, idx) => {
    batch.set(
      doc(fs, 'projects', proj.slug),
      {
        ...proj,
        thumbnail: proj.bannerUrl || '',
        images: proj.bannerUrl ? [proj.bannerUrl] : [],
        published: true,
        order: idx + 1,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  });

  // Seed Blogs
  seedBlogs.forEach((blog) => {
    batch.set(
      doc(fs, 'blogs', blog.id),
      {
        title: blog.title,
        slug: blog.id,
        subtitle: blog.subtitle,
        excerpt: blog.summary,
        summary: blog.summary,
        content: blog.content,
        contentHtml: '',
        category: blog.category,
        tags: blog.tags || [],
        readTime: blog.readTime,
        date: blog.date,
        author: personalInfo.name,
        authorAvatar: '/tanuj-photo.png',
        coverImage: '',
        published: true,
        featured: true,
        seoTitle: blog.title,
        seoDescription: blog.summary,
        views: 0,
        publishedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  });

  await batch.commit();
}
