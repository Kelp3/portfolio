import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_ARTICLES, DEFAULT_PROFILE, DEFAULT_PROJECTS } from '../data/defaultPortfolioData';
import {
  ArticleItem,
  ContactMessageItem,
  ContactStatus,
  FIELD_LIMITS,
  ProjectItem,
  SiteProfile,
} from '../types/portfolio';
import { db, handleFirestoreError, OperationType } from './firebase';

function trimTo(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.min(120, Math.ceil(words / 200)));
}

export async function fetchSiteProfile(): Promise<{ profile: SiteProfile; existsInDb: boolean }> {
  const path = 'siteConfig/profile';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'profile'));
    if (!snap.exists()) {
      return { profile: DEFAULT_PROFILE, existsInDb: false };
    }
    const data = snap.data();
    return {
      existsInDb: true,
      profile: {
        fullName: data.fullName || DEFAULT_PROFILE.fullName,
        professionalTitle: data.professionalTitle || DEFAULT_PROFILE.professionalTitle,
        headline: data.headline || DEFAULT_PROFILE.headline,
        introBio: data.introBio || DEFAULT_PROFILE.introBio,
        interestsSummary: data.interestsSummary || DEFAULT_PROFILE.interestsSummary,
        profileImageUrl:
          typeof data.profileImageUrl === 'string' &&
          data.profileImageUrl.trim() !== '' &&
          !data.profileImageUrl.includes('gideon_studio_portrait_')
            ? data.profileImageUrl
            : DEFAULT_PROFILE.profileImageUrl,
        availabilityEnabled: Boolean(data.availabilityEnabled),
        availabilityLabel: data.availabilityLabel || '',
        cvDownloadUrl: typeof data.cvDownloadUrl === 'string' ? data.cvDownloadUrl : '',
        contactEmail: typeof data.contactEmail === 'string' ? data.contactEmail : '',
        githubUrl: typeof data.githubUrl === 'string' ? data.githubUrl : '',
        linkedinUrl: typeof data.linkedinUrl === 'string' ? data.linkedinUrl : '',
        whatsappUrl: typeof data.whatsappUrl === 'string' ? data.whatsappUrl : '',
        locationLabel: typeof data.locationLabel === 'string' ? data.locationLabel : '',
        aboutSections: {
          personalIntro: data.aboutSections?.personalIntro || DEFAULT_PROFILE.aboutSections.personalIntro,
          education: data.aboutSections?.education || DEFAULT_PROFILE.aboutSections.education,
          experience: data.aboutSections?.experience || DEFAULT_PROFILE.aboutSections.experience,
          careerGoals: data.aboutSections?.careerGoals || DEFAULT_PROFILE.aboutSections.careerGoals,
          philosophy: data.aboutSections?.philosophy || DEFAULT_PROFILE.aboutSections.philosophy,
          personalInterests:
            data.aboutSections?.personalInterests || DEFAULT_PROFILE.aboutSections.personalInterests,
        },
        skillCategories: Array.isArray(data.skillCategories)
          ? data.skillCategories
          : DEFAULT_PROFILE.skillCategories,
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteProfile(profile: SiteProfile): Promise<void> {
  const path = 'siteConfig/profile';
  try {
    const sanitized = {
      fullName: trimTo(profile.fullName, FIELD_LIMITS.FULL_NAME_MAX),
      professionalTitle: trimTo(profile.professionalTitle, FIELD_LIMITS.TITLE_MAX),
      headline: trimTo(profile.headline, FIELD_LIMITS.HEADLINE_MAX),
      introBio: trimTo(profile.introBio, FIELD_LIMITS.INTRO_BIO_MAX),
      interestsSummary: trimTo(profile.interestsSummary, FIELD_LIMITS.INTERESTS_MAX),
      profileImageUrl: trimTo(profile.profileImageUrl, FIELD_LIMITS.URL_MAX),
      availabilityEnabled: Boolean(profile.availabilityEnabled),
      availabilityLabel: trimTo(profile.availabilityLabel, 80),
      cvDownloadUrl: trimTo(profile.cvDownloadUrl, FIELD_LIMITS.URL_MAX),
      contactEmail: trimTo(profile.contactEmail, FIELD_LIMITS.CONTACT_EMAIL_MAX),
      githubUrl: trimTo(profile.githubUrl, FIELD_LIMITS.LINK_MAX),
      linkedinUrl: trimTo(profile.linkedinUrl, FIELD_LIMITS.LINK_MAX),
      whatsappUrl: trimTo(profile.whatsappUrl, FIELD_LIMITS.LINK_MAX),
      locationLabel: trimTo(profile.locationLabel, 80),
      aboutSections: {
        personalIntro: trimTo(profile.aboutSections.personalIntro, FIELD_LIMITS.ABOUT_SECTION_MAX),
        education: trimTo(profile.aboutSections.education, FIELD_LIMITS.ABOUT_SECTION_MAX),
        experience: trimTo(profile.aboutSections.experience, FIELD_LIMITS.ABOUT_SECTION_MAX),
        careerGoals: trimTo(profile.aboutSections.careerGoals, FIELD_LIMITS.ABOUT_SECTION_MAX),
        philosophy: trimTo(profile.aboutSections.philosophy, FIELD_LIMITS.ABOUT_SECTION_MAX),
        personalInterests: trimTo(profile.aboutSections.personalInterests, FIELD_LIMITS.ABOUT_SECTION_MAX),
      },
      skillCategories: profile.skillCategories.slice(0, 8).map((cat) => ({
        id: trimTo(cat.id || slugify(cat.title) || 'category', 40),
        title: trimTo(cat.title, 80),
        description: trimTo(cat.description, 200),
        skills: cat.skills.map((s) => trimTo(s, 60)).filter(Boolean).slice(0, 15),
      })),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'siteConfig', 'profile'), sanitized);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchProjects(includeDrafts: boolean): Promise<{
  items: ProjectItem[];
  fromDatabase: boolean;
}> {
  const path = 'projects';
  try {
    const q = includeDrafts
      ? query(collection(db, path), orderBy('sortOrder', 'asc'), limit(50))
      : query(collection(db, path), where('published', '==', true), limit(50));

    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: includeDrafts ? [] : DEFAULT_PROJECTS, fromDatabase: false };
    }
    const items: ProjectItem[] = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          slug: data.slug || d.id,
          title: data.title || '',
          summary: data.summary || '',
          category: data.category || 'Full-Stack',
          technologies: Array.isArray(data.technologies) ? data.technologies : [],
          features: Array.isArray(data.features) ? data.features : [],
          screenshotUrl: data.screenshotUrl || '',
          githubUrl: data.githubUrl || '',
          liveUrl: data.liveUrl || '',
          isSampleTemplate: Boolean(data.isSampleTemplate),
          challenge: data.challenge || '',
          implementation: data.implementation || '',
          outcome: data.outcome || '',
          featured: Boolean(data.featured),
          published: Boolean(data.published),
          sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
        };
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);

    return { items, fromDatabase: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProject(project: ProjectItem, isNew: boolean): Promise<void> {
  const id = trimTo(project.id || slugify(project.title), 120);
  const path = `projects/${id}`;
  try {
    const slug = slugify(project.slug || project.title) || id;
    const basePayload = {
      slug: trimTo(slug, 120),
      title: trimTo(project.title, FIELD_LIMITS.TITLE_MAX),
      summary: trimTo(project.summary, FIELD_LIMITS.PROJECT_SUMMARY_MAX),
      category: trimTo(project.category, 60),
      technologies: project.technologies
        .map((t) => trimTo(t, 50))
        .filter(Boolean)
        .slice(0, FIELD_LIMITS.PROJECT_TECH_MAX),
      features: project.features
        .map((f) => trimTo(f, 200))
        .filter(Boolean)
        .slice(0, FIELD_LIMITS.PROJECT_FEATURES_MAX),
      screenshotUrl: trimTo(project.screenshotUrl, FIELD_LIMITS.URL_MAX),
      githubUrl: trimTo(project.githubUrl, FIELD_LIMITS.LINK_MAX),
      liveUrl: trimTo(project.liveUrl, FIELD_LIMITS.LINK_MAX),
      isSampleTemplate: Boolean(project.isSampleTemplate),
      challenge: trimTo(project.challenge, FIELD_LIMITS.PROJECT_CASE_SECTION_MAX),
      implementation: trimTo(project.implementation, FIELD_LIMITS.PROJECT_CASE_SECTION_MAX),
      outcome: trimTo(project.outcome, FIELD_LIMITS.PROJECT_CASE_SECTION_MAX),
      featured: Boolean(project.featured),
      published: Boolean(project.published),
      sortOrder: Math.max(0, Math.min(10000, Number(project.sortOrder) || 0)),
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'projects', id), {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'projects', id), basePayload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function removeProject(id: string): Promise<void> {
  const path = `projects/${id}`;
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchArticles(includeDrafts: boolean): Promise<{
  items: ArticleItem[];
  fromDatabase: boolean;
}> {
  const path = 'articles';
  try {
    const q = includeDrafts
      ? query(collection(db, path), orderBy('publishedDate', 'desc'), limit(50))
      : query(collection(db, path), where('published', '==', true), limit(50));

    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: includeDrafts ? [] : DEFAULT_ARTICLES, fromDatabase: false };
    }
    const items: ArticleItem[] = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          slug: data.slug || d.id,
          title: data.title || '',
          excerpt: data.excerpt || '',
          content: data.content || '',
          category: data.category || 'Software Development',
          tags: Array.isArray(data.tags) ? data.tags : [],
          coverImageUrl: data.coverImageUrl || '',
          featured: Boolean(data.featured),
          published: Boolean(data.published),
          readingTimeMinutes:
            typeof data.readingTimeMinutes === 'number' ? data.readingTimeMinutes : 4,
          authorName: data.authorName || 'Gideon Katwa',
          publishedDate: data.publishedDate || '',
        };
      })
      .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));

    return { items, fromDatabase: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveArticle(article: ArticleItem, isNew: boolean): Promise<void> {
  const id = trimTo(article.id || slugify(article.title), 128);
  const path = `articles/${id}`;
  try {
    const slug = slugify(article.slug || article.title) || id;
    const content = trimTo(article.content, FIELD_LIMITS.ARTICLE_CONTENT_MAX);
    const readingTimeMinutes = estimateReadingTime(content);
    const basePayload = {
      slug: trimTo(slug, 140),
      title: trimTo(article.title, FIELD_LIMITS.ARTICLE_TITLE_MAX),
      excerpt: trimTo(article.excerpt, FIELD_LIMITS.ARTICLE_EXCERPT_MAX),
      content,
      category: trimTo(article.category, 60),
      tags: article.tags
        .map((t) => trimTo(t, 40))
        .filter(Boolean)
        .slice(0, FIELD_LIMITS.ARTICLE_TAGS_MAX),
      coverImageUrl: trimTo(article.coverImageUrl, FIELD_LIMITS.URL_MAX),
      featured: Boolean(article.featured),
      published: Boolean(article.published),
      readingTimeMinutes,
      authorName: trimTo(article.authorName || 'Gideon Katwa', FIELD_LIMITS.FULL_NAME_MAX),
      publishedDate: trimTo(article.publishedDate || new Date().toISOString().slice(0, 10), 40),
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'articles', id), {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'articles', id), basePayload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function removeArticle(id: string): Promise<void> {
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitContactMessage(input: {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}): Promise<void> {
  const id = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `contactMessages/${id}`;
  try {
    await setDoc(doc(db, 'contactMessages', id), {
      senderName: trimTo(input.senderName, FIELD_LIMITS.CONTACT_NAME_MAX),
      senderEmail: trimTo(input.senderEmail, FIELD_LIMITS.CONTACT_EMAIL_MAX),
      subject: trimTo(input.subject, FIELD_LIMITS.CONTACT_SUBJECT_MAX),
      message: trimTo(input.message, FIELD_LIMITS.CONTACT_MESSAGE_MAX),
      status: 'unread',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessageItem[]> {
  const path = 'contactMessages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : '';
      return {
        id: d.id,
        senderName: data.senderName || '',
        senderEmail: data.senderEmail || '',
        subject: data.subject || '',
        message: data.message || '',
        status: (data.status as ContactStatus) || 'unread',
        createdAtIso: ts,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatus(id: string, status: ContactStatus): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await updateDoc(doc(db, 'contactMessages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Explicit admin-initiated seeding of starter profile, sample projects, and starter articles.
 */
export async function seedStarterContentToFirestore(): Promise<void> {
  const path = 'siteConfig/profile';
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'siteConfig', 'profile'), {
      ...DEFAULT_PROFILE,
      updatedAt: serverTimestamp(),
    });

    for (const proj of DEFAULT_PROJECTS) {
      batch.set(doc(db, 'projects', proj.id), {
        slug: proj.slug,
        title: proj.title,
        summary: proj.summary,
        category: proj.category,
        technologies: proj.technologies,
        features: proj.features,
        screenshotUrl: proj.screenshotUrl,
        githubUrl: proj.githubUrl,
        liveUrl: proj.liveUrl,
        isSampleTemplate: proj.isSampleTemplate,
        challenge: proj.challenge,
        implementation: proj.implementation,
        outcome: proj.outcome,
        featured: proj.featured,
        published: proj.published,
        sortOrder: proj.sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const art of DEFAULT_ARTICLES) {
      batch.set(doc(db, 'articles', art.id), {
        slug: art.slug,
        title: art.title,
        excerpt: art.excerpt,
        content: art.content,
        category: art.category,
        tags: art.tags,
        coverImageUrl: art.coverImageUrl,
        featured: art.featured,
        published: art.published,
        readingTimeMinutes: art.readingTimeMinutes,
        authorName: art.authorName,
        publishedDate: art.publishedDate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
