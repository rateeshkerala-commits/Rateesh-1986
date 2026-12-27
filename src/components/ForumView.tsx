import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Film,
  Languages,
  Loader2,
  MessageSquare,
  Music,
  Pause,
  Play,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FORUM_SECTION_LABELS, STARTER_THREADS } from '../data/muchilotGuideData';
import { DEVOTIONAL_VIDEO_LIBRARY } from '../data/devotionalMediaData';
import { LANGUAGE_METADATA } from '../data/translations';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';
import {
  BLUEPRINT_LIMITS,
  FORUM_LANGUAGES,
  FORUM_SECTIONS,
  type ForumLanguage,
  type ForumSection,
  type ThreadMediaType,
} from '../lib/firebase';
import {
  buildYouTubeEmbedUrl,
  extractYouTubeVideoId,
  isSafeExternalHttpsUrl,
} from '../utils/mediaHelpers';
import { ForumMediaHub } from './ForumMediaHub';
import { SocialConnectHub } from './SocialConnectHub';

export interface ForumReplyRecord {
  id: string;
  threadId: string;
  authorId: string;
  authorName: string;
  body: string;
  sourceCitation: string;
  createdAtLabel: string;
}

export interface ForumThreadRecord {
  id: string;
  authorId: string;
  authorName: string;
  section: ForumSection;
  language: ForumLanguage;
  title: string;
  body: string;
  sourceCitation: string;
  mediaType?: ThreadMediaType;
  mediaUrl?: string;
  stotramId?: string;
  replyCount: number;
  createdAtLabel: string;
  isReference: boolean;
  sampleReplies?: { authorName: string; body: string; sourceCitation?: string }[];
}

interface ForumViewProps {
  userUid: string | null;
  userName: string | null;
  onSignIn: () => Promise<void>;
  threads: ForumThreadRecord[];
  repliesByThread: Record<string, ForumReplyRecord[]>;
  loadingRepliesFor: string | null;
  onSelectThread: (thread: ForumThreadRecord) => void;
  onCreateThread: (payload: {
    section: ForumSection;
    language: ForumLanguage;
    title: string;
    body: string;
    sourceCitation: string;
    mediaType: ThreadMediaType;
    mediaUrl: string;
    stotramId: string;
  }) => Promise<void>;
  onDeleteThread: (threadId: string) => Promise<void>;
  onCreateReply: (payload: {
    threadId: string;
    body: string;
    sourceCitation: string;
  }) => Promise<void>;
  onDeleteReply: (threadId: string, replyId: string) => Promise<void>;
  preferredLanguage?: ForumLanguage;
  onChangeLanguage?: (lang: ForumLanguage) => void;
  recitation: RecitationPlayerControls;
  openSocialToken?: number;
}

interface TranslatedThreadText {
  targetLanguage: ForumLanguage;
  title: string;
  body: string;
}

export function ForumView({
  userUid,
  onSignIn,
  threads,
  repliesByThread,
  loadingRepliesFor,
  onSelectThread,
  onCreateThread,
  onDeleteThread,
  onCreateReply,
  onDeleteReply,
  preferredLanguage = 'English',
  onChangeLanguage,
  recitation,
  openSocialToken = 0,
}: ForumViewProps) {
  const [forumMode, setForumMode] = useState<'discussions' | 'media' | 'social'>('discussions');
  const [sectionFilter, setSectionFilter] = useState<'All' | ForumSection>('All');
  const [languageFilter, setLanguageFilter] = useState<'All' | ForumLanguage>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeThreadId, setActiveThreadId] = useState<string>(STARTER_THREADS[0].id);
  const [showNewForm, setShowNewForm] = useState(false);

  const [newSection, setNewSection] = useState<ForumSection>('Ask a guru swami');
  const [newLanguage, setNewLanguage] = useState<ForumLanguage>(preferredLanguage);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newCitation, setNewCitation] = useState('');
  const [newMediaType, setNewMediaType] = useState<ThreadMediaType>('none');
  const [newStotramId, setNewStotramId] = useState<string>(
    recitation.tracks[0]?.id ?? 'muchilot-thottam'
  );
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [postingThread, setPostingThread] = useState(false);

  const [translations, setTranslations] = useState<Record<string, TranslatedThreadText>>({});
  const [showOriginalIds, setShowOriginalIds] = useState<Set<string>>(new Set());
  const [translatingId, setTranslatingId] = useState<string | null>(null);
  const [translateError, setTranslateError] = useState<string | null>(null);

  useEffect(() => {
    setNewLanguage(preferredLanguage);
  }, [preferredLanguage]);

  useEffect(() => {
    if (openSocialToken > 0) {
      setForumMode('social');
      setShowNewForm(false);
    }
  }, [openSocialToken]);

  const [replyBody, setReplyBody] = useState('');
  const [replyCitation, setReplyCitation] = useState('');
  const [postingReply, setPostingReply] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const mergedThreads: ForumThreadRecord[] = useMemo(() => {
    const refThreads: ForumThreadRecord[] = STARTER_THREADS.map((t) => ({
      ...t,
      authorId: 'reference',
    }));
    return [...threads, ...refThreads];
  }, [threads]);

  const filteredThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedThreads.filter((t) => {
      if (sectionFilter !== 'All' && t.section !== sectionFilter) return false;
      if (languageFilter !== 'All' && t.language !== languageFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        t.authorName.toLowerCase().includes(q)
      );
    });
  }, [mergedThreads, sectionFilter, languageFilter, searchQuery]);

  const activeThread = useMemo(() => {
    return (
      filteredThreads.find((t) => t.id === activeThreadId) ??
      filteredThreads[0] ??
      mergedThreads[0]
    );
  }, [filteredThreads, mergedThreads, activeThreadId]);

  const handleOpenThread = (thread: ForumThreadRecord) => {
    setActiveThreadId(thread.id);
    setConfirmDeleteId(null);
    setTranslateError(null);
    onSelectThread(thread);
    if (window.innerWidth < 1024) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleTranslateThread = async (thread: ForumThreadRecord) => {
    const cacheKey = `${thread.id}:${preferredLanguage}`;
    if (translations[cacheKey]) {
      setShowOriginalIds((prev) => {
        const next = new Set(prev);
        if (next.has(cacheKey)) {
          next.delete(cacheKey);
        } else {
          next.add(cacheKey);
        }
        return next;
      });
      return;
    }

    setTranslatingId(thread.id);
    setTranslateError(null);
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts: [thread.title, thread.body],
          targetLanguage: preferredLanguage,
        }),
      });
      const data = (await response.json()) as {
        translations?: string[];
        error?: string;
      };
      if (!response.ok || !Array.isArray(data?.translations) || data.translations.length === 0) {
        throw new Error(data?.error || `Translation failed (${response.status}).`);
      }

      const [translatedTitle, translatedBody] = data.translations;
      setTranslations((prev) => ({
        ...prev,
        [cacheKey]: {
          targetLanguage: preferredLanguage,
          title: String(translatedTitle || thread.title),
          body: String(translatedBody || thread.body),
        },
      }));
      setShowOriginalIds((prev) => {
        const next = new Set(prev);
        next.delete(cacheKey);
        return next;
      });
    } catch (err) {
      setTranslateError(
        err instanceof Error ? err.message : 'Unable to translate discussion right now.'
      );
    } finally {
      setTranslatingId(null);
    }
  };

  const handleSubmitThread = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!userUid) {
      setNotice({
        type: 'err',
        text: 'Please sign in with Google to post a discussion or ask a Kavu elder.',
      });
      return;
    }

    const cleanTitle = newTitle.trim();
    const cleanBody = newBody.trim();
    const cleanCite = newCitation.trim();
    const cleanMediaUrl = newMediaType === 'video' ? newMediaUrl.trim() : '';
    const cleanStotramId = newMediaType === 'song' ? newStotramId : '';

    if (
      cleanTitle.length < BLUEPRINT_LIMITS.THREAD_TITLE_MIN ||
      cleanTitle.length > BLUEPRINT_LIMITS.THREAD_TITLE_MAX
    ) {
      setNotice({ type: 'err', text: 'Title must be 4–180 characters.' });
      return;
    }
    if (
      cleanBody.length < BLUEPRINT_LIMITS.THREAD_BODY_MIN ||
      cleanBody.length > BLUEPRINT_LIMITS.THREAD_BODY_MAX
    ) {
      setNotice({ type: 'err', text: 'Message must be 10–4000 characters.' });
      return;
    }
    if (cleanCite.length > BLUEPRINT_LIMITS.SOURCE_CITATION_MAX) {
      setNotice({ type: 'err', text: 'Source citation must be 240 characters or fewer.' });
      return;
    }
    if (newMediaType === 'video') {
      if (
        !cleanMediaUrl ||
        cleanMediaUrl.length > BLUEPRINT_LIMITS.THREAD_MEDIA_URL_MAX ||
        !isSafeExternalHttpsUrl(cleanMediaUrl) ||
        !extractYouTubeVideoId(cleanMediaUrl)
      ) {
        setNotice({
          type: 'err',
          text: 'Enter a valid https:// YouTube video URL (youtube.com/watch?v=... or youtu.be/...).',
        });
        return;
      }
    }

    setPostingThread(true);
    try {
      await onCreateThread({
        section: newSection,
        language: newLanguage,
        title: cleanTitle,
        body: cleanBody,
        sourceCitation: cleanCite,
        mediaType: newMediaType,
        mediaUrl: cleanMediaUrl,
        stotramId: cleanStotramId,
      });
      setNewTitle('');
      setNewBody('');
      setNewCitation('');
      setNewMediaType('none');
      setNewMediaUrl('');
      setShowNewForm(false);
      setForumMode('discussions');
      setNotice({
        type: 'ok',
        text: 'Amme Bhagavathi Saranam. Your thread has been published to the forum.',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to post thread.',
      });
    } finally {
      setPostingThread(false);
    }
  };

  const handleSubmitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!activeThread || activeThread.isReference) return;

    if (!userUid) {
      setNotice({
        type: 'err',
        text: 'Please sign in with Google to reply to fellow devotees.',
      });
      return;
    }

    const cleanBody = replyBody.trim();
    const cleanCite = replyCitation.trim();
    if (
      cleanBody.length < BLUEPRINT_LIMITS.REPLY_BODY_MIN ||
      cleanBody.length > BLUEPRINT_LIMITS.REPLY_BODY_MAX
    ) {
      setNotice({ type: 'err', text: 'Reply must be 2–2500 characters.' });
      return;
    }

    setPostingReply(true);
    try {
      await onCreateReply({
        threadId: activeThread.id,
        body: cleanBody,
        sourceCitation: cleanCite,
      });
      setReplyBody('');
      setReplyCitation('');
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to post reply.',
      });
    } finally {
      setPostingReply(false);
    }
  };

  const activeLiveReplies = activeThread ? repliesByThread[activeThread.id] || [] : [];

  const communityMediaThreads = useMemo(() => {
    return mergedThreads.filter(
      (t) => Boolean(t.stotramId) || Boolean(t.mediaUrl && extractYouTubeVideoId(t.mediaUrl))
    );
  }, [mergedThreads]);

  const handleStartSongThread = (payload: {
    stotramId: string;
    title: string;
    body: string;
    language: ForumLanguage;
  }) => {
    setForumMode('discussions');
    setNewSection('Bhajans and music');
    setNewLanguage(payload.language);
    setNewTitle(payload.title);
    setNewBody(payload.body);
    setNewMediaType('song');
    setNewStotramId(payload.stotramId);
    setNewMediaUrl('');
    setShowNewForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareYouTubeVideo = () => {
    setForumMode('discussions');
    setNewSection('Bhajans and music');
    setNewMediaType('video');
    setShowNewForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-4 lg:pt-6 space-y-8 sm:space-y-10">
      {/* Header */}
      <header className="pb-8 border-b border-[#E5DDD0] dark:border-[#26324E] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
            Section 15 · Devotee Sangam, Thottam &amp; Sacred Videos
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-3">
            Devotee Forum, Thottam &amp; Videos
          </h1>
          <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
            Connect across eight community sections and twelve languages. Listen to Muchilot
            Bhagavathi Thottam and Devi stotrams, watch visual darshan and Kaliyattam features,
            share YouTube videos, and ask Kavu elders about rituals or Perumkaliyattam traditions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForumMode('discussions');
            setShowNewForm((prev) => !prev);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors self-start whitespace-nowrap shrink-0 shadow-xs"
        >
          {showNewForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showNewForm ? 'Close Composer' : 'Start Discussion / Share Song or Video'}
        </button>
      </header>

      {/* Forum Workspace Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Forum Sections Mode"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] border border-[#E5DDD0] dark:border-[#26324E] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={forumMode === 'discussions'}
            onClick={() => setForumMode('discussions')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              forumMode === 'discussions'
                ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Discussions &amp; Q&amp;A ({mergedThreads.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={forumMode === 'media'}
            onClick={() => {
              setForumMode('media');
              setShowNewForm(false);
            }}
            data-testid="forum-media-tab"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              forumMode === 'media'
                ? 'bg-[#9B1C1C] text-[#FBF9F5] shadow-xs'
                : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Devotional Songs &amp; Videos ({recitation.tracks.length} Songs ·{' '}
            {DEVOTIONAL_VIDEO_LIBRARY.length} Films)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={forumMode === 'social'}
            onClick={() => {
              setForumMode('social');
              setShowNewForm(false);
            }}
            data-testid="forum-social-tab"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              forumMode === 'social'
                ? 'bg-[#92400E] text-[#FBF9F5] shadow-xs'
                : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            Social Connect &amp; Share
          </button>
        </div>

        <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
          Greet every member warmly with “Amme Saranam” · Attach Thottams or videos to any thread
        </p>
      </div>

      {/* Forum Guidelines Bar */}
      <div className="p-5 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            Forum Guidelines
          </p>
          <p className="text-[#1C1917] dark:text-[#F5EDE0] font-medium">
            Be kind, respectful, and truthful in every exchange.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            Fellowship
          </p>
          <p className="text-[#44403C] dark:text-[#D1C6B5]">
            Honour every devotee, artisan, and Kavu lineage equally without distinction.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            Accuracy
          </p>
          <p className="text-[#44403C] dark:text-[#D1C6B5]">
            Note your Kavu or Thottam source when sharing regional lore or festival dates.
          </p>
        </div>
      </div>

      {/* Notice */}
      {notice && (
        <div
          className={`p-4 rounded-xl text-sm border flex items-center justify-between gap-4 ${
            notice.type === 'ok'
              ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
              : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
          }`}
        >
          <span>{notice.text}</span>
          {!userUid && notice.type === 'err' && (
            <button
              type="button"
              onClick={onSignIn}
              className="px-4 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
          )}
        </div>
      )}

      {/* New Thread Composer */}
      <AnimatePresence>
        {showNewForm && (
          <motion.section
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 sm:p-8 shadow-xs"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  New Forum Topic or Question for a Karnavar
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-1">
                  Remember to address fellow devotees respectfully and note your Kavu or Thottam
                  source when sharing traditions.
                </p>
              </div>
              {!userUid && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium whitespace-nowrap shrink-0"
                >
                  Sign In First
                </button>
              )}
            </div>

            <form onSubmit={handleSubmitThread} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Forum Section
                  </label>
                  <select
                    value={newSection}
                    onChange={(e) => setNewSection(e.target.value as ForumSection)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {FORUM_SECTIONS.map((sec) => (
                      <option key={sec} value={sec}>
                        {FORUM_SECTION_LABELS[sec]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Language
                  </label>
                  <select
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value as ForumLanguage)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {FORUM_LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                  Topic Title
                </label>
                <input
                  type="text"
                  required
                  minLength={BLUEPRINT_LIMITS.THREAD_TITLE_MIN}
                  maxLength={BLUEPRINT_LIMITS.THREAD_TITLE_MAX}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Question on preparing offerings for annual Kaliyattam"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={BLUEPRINT_LIMITS.THREAD_BODY_MIN}
                  maxLength={BLUEPRINT_LIMITS.THREAD_BODY_MAX}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Write clearly and respectfully..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                  Thottam / Kavu Source Citation (Optional)
                </label>
                <input
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.SOURCE_CITATION_MAX}
                  value={newCitation}
                  onChange={(e) => setNewCitation(e.target.value)}
                  placeholder="e.g. Karivellur Thottam Pattu / Kolathunadu Oral Tradition"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              {/* Optional Devotional Song or Video Attachment */}
              <div className="pt-2 border-t border-[#D6CEBE] dark:border-[#344263] space-y-3">
                <span className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  Attach Thottam / Devi Song or YouTube Video (Optional)
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'none', label: 'Text Only' },
                      { id: 'song', label: 'Attach Devotional Song / Stotram' },
                      { id: 'video', label: 'Attach YouTube Video' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNewMediaType(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        newMediaType === opt.id
                          ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {newMediaType === 'song' && (
                  <div>
                    <label
                      htmlFor="forum-composer-song"
                      className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5"
                    >
                      Choose Playable Stotram or Bhajan
                    </label>
                    <select
                      id="forum-composer-song"
                      value={newStotramId}
                      onChange={(e) => setNewStotramId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                    >
                      {recitation.tracks.map((track) => (
                        <option key={track.id} value={track.id}>
                          {track.title} ({track.raga})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {newMediaType === 'video' && (
                  <div>
                    <label
                      htmlFor="forum-composer-video-url"
                      className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5"
                    >
                      YouTube Video Link
                    </label>
                    <input
                      id="forum-composer-video-url"
                      type="url"
                      maxLength={BLUEPRINT_LIMITS.THREAD_MEDIA_URL_MAX}
                      value={newMediaUrl}
                      onChange={(e) => setNewMediaUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={postingThread}
                  className="px-6 py-2.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors"
                >
                  {postingThread ? 'Publishing...' : 'Publish Topic'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="px-4 py-2.5 text-sm text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {forumMode === 'social' ? (
        <SocialConnectHub
          defaultLanguage={preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English'}
          onGlobalLanguageChange={(lang) => onChangeLanguage?.(lang)}
          onShareChannelInForum={() => {
            setForumMode('discussions');
            setNewSection('Seva corner');
            setNewTitle('Official Kavu / Fellowship Social Channel: ');
            setNewBody(
              'Amme Bhagavathi Saranam! Sharing our verified Kavu / fellowship social media channel so devotees can stay connected for Kaliyattam updates and Annadanam: ',
            );
            setShowNewForm(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : forumMode === 'media' ? (
        <ForumMediaHub
          recitation={recitation}
          preferredLanguage={preferredLanguage}
          communityMediaThreads={communityMediaThreads}
          onStartSongThread={handleStartSongThread}
          onOpenCommunityThread={(thread) => {
            setForumMode('discussions');
            handleOpenThread(thread);
          }}
          onShareYouTubeVideo={handleShareYouTubeVideo}
        />
      ) : (
        <>

      {/* Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search forum discussions..."
              aria-label="Search forum discussions"
              className="w-full pl-10 pr-4 py-2 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
              {filteredThreads.length} {filteredThreads.length === 1 ? 'topic' : 'topics'}
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="forum-lang-filter" className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] whitespace-nowrap">
                Language:
              </label>
              <select
                id="forum-lang-filter"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value as 'All' | ForumLanguage)}
                className="px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
              >
                <option value="All">All 12 Languages</option>
                {FORUM_LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 8 Sections Filter Bar */}
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...FORUM_SECTIONS] as const).map((sec) => {
            const active = sectionFilter === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                {sec === 'All' ? 'All Sections' : FORUM_SECTION_LABELS[sec]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Forum Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Thread List */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 divide-y divide-[#E5DDD0] dark:divide-[#26324E] shadow-xs">
          {filteredThreads.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-serif text-xl text-[#1C1917] dark:text-[#F5EDE0] mb-1">No matching discussions</p>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                Adjust your section or language filter, or start a new thread.
              </p>
            </div>
          ) : (
            filteredThreads.map((thread) => {
              const selected = activeThread?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => handleOpenThread(thread)}
                  className={`w-full text-left p-5 transition-colors block ${
                    selected ? 'bg-[#F4EFE6] dark:bg-[#131B2E]' : 'hover:bg-[#F4EFE6]/50 dark:hover:bg-[#1A243C]/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397] mb-1.5">
                    <span className="font-semibold text-[#9B1C1C] dark:text-[#F87171]">
                      {FORUM_SECTION_LABELS[thread.section] ?? thread.section}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{thread.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{thread.replyCount} replies</span>
                    {thread.stotramId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">Includes Song</span>
                      </>
                    )}
                    {thread.mediaUrl && extractYouTubeVideoId(thread.mediaUrl) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">Includes Video</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug mb-1.5">
                    {thread.title}
                  </h2>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                    {thread.authorName} · {thread.createdAtLabel}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Thread Detail View */}
        <div
          ref={detailRef}
          className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-6 sm:p-8 shadow-xs"
        >
          <AnimatePresence mode="wait">
            {activeThread ? (
              <motion.div
                key={activeThread.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                      <span className="font-semibold text-[#9B1C1C] dark:text-[#F87171]">
                        {FORUM_SECTION_LABELS[activeThread.section] ?? activeThread.section}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeThread.language}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeThread.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeThread.createdAtLabel}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {activeThread.language !== preferredLanguage && (() => {
                        const cacheKey = `${activeThread.id}:${preferredLanguage}`;
                        const hasTranslation = Boolean(translations[cacheKey]);
                        const showingOriginal = showOriginalIds.has(cacheKey);
                        const isLoading = translatingId === activeThread.id;
                        return (
                          <button
                            type="button"
                            data-testid="forum-translate-button"
                            disabled={isLoading}
                            onClick={() => void handleTranslateThread(activeThread)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                          >
                            {isLoading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9B1C1C] dark:text-[#F87171]" />
                            ) : (
                              <Languages className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                            )}
                            {isLoading
                              ? 'Translating...'
                              : hasTranslation
                              ? showingOriginal
                                ? `Show ${preferredLanguage}`
                                : 'Show Original'
                              : `Translate to ${LANGUAGE_METADATA[preferredLanguage].nativeLabel}`}
                          </button>
                        );
                      })()}

                      {!activeThread.isReference && userUid === activeThread.authorId && (
                        <div className="flex items-center gap-2">
                          {confirmDeleteId === activeThread.id ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onDeleteThread(activeThread.id)}
                                className="text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5] underline"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-xs text-[#57534E] dark:text-[#ABA397]"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(activeThread.id)}
                              aria-label="Delete thread"
                              className="text-xs text-[#57534E] dark:text-[#ABA397] hover:text-[#991B1B] inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {translateError && (
                    <p className="mb-3 p-2.5 rounded-lg text-xs bg-[#FEF2F2] dark:bg-[#2F1419] border border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]">
                      {translateError}
                    </p>
                  )}

                  {(() => {
                    const cacheKey = `${activeThread.id}:${preferredLanguage}`;
                    const translated = translations[cacheKey];
                    const useTranslated =
                      Boolean(translated) && !showOriginalIds.has(cacheKey);
                    return (
                      <>
                        {useTranslated && (
                          <p className="text-[11px] uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1.5">
                            Translated to {preferredLanguage} ({LANGUAGE_METADATA[preferredLanguage].nativeLabel})
                          </p>
                        )}
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-4">
                          {useTranslated ? translated.title : activeThread.title}
                        </h2>
                        <p className="text-sm sm:text-base text-[#292524] dark:text-[#EAE0D0] leading-relaxed whitespace-pre-line">
                          {useTranslated ? translated.body : activeThread.body}
                        </p>
                      </>
                    );
                  })()}
                  {activeThread.sourceCitation && (
                    <p className="mt-4 text-xs text-[#57534E] dark:text-[#ABA397] italic">
                      Source cited: {activeThread.sourceCitation}
                    </p>
                  )}

                  {/* Inline Attached Devotional Song Player */}
                  {activeThread.stotramId && (() => {
                    const attachedSong = recitation.tracks.find(
                      (t) => t.id === activeThread.stotramId
                    );
                    if (!attachedSong) return null;
                    const isPlayingThis =
                      recitation.activeTrack.id === attachedSong.id &&
                      recitation.status === 'playing';
                    return (
                      <div className="mt-5 p-4 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5 min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                            Attached Devotional Song · {attachedSong.raga}
                          </p>
                          <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
                            {attachedSong.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (recitation.activeTrack.id === attachedSong.id) {
                                recitation.togglePlayPause();
                              } else {
                                recitation.selectTrack(attachedSong.id, true);
                              }
                            }}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              isPlayingThis
                                ? 'bg-[#9B1C1C] text-[#FBF9F5]'
                                : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                            }`}
                          >
                            {isPlayingThis ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5" />
                            )}
                            {isPlayingThis ? 'Pause Chant' : 'Play Chant'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setForumMode('media')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
                          >
                            <Music className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                            Open Lyrics Stage
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Inline Attached YouTube Video Player */}
                  {activeThread.mediaUrl && (() => {
                    const ytId = extractYouTubeVideoId(activeThread.mediaUrl);
                    if (!ytId) return null;
                    return (
                      <div className="mt-5 space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[11px] uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                            Shared Devotional Video
                          </p>
                          <a
                            href={activeThread.mediaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Open on YouTube
                          </a>
                        </div>
                        <div className="aspect-video rounded-xl overflow-hidden border border-[#D6CEBE] dark:border-[#344263] bg-[#1C1917] dark:bg-[#253252]">
                          <iframe
                            title={activeThread.title}
                            src={buildYouTubeEmbedUrl(ytId)}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Replies List */}
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#9B1C1C] dark:text-[#F87171]" />
                    Community Responses
                  </h3>

                  {activeThread.isReference ? (
                    <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E]">
                      {(activeThread.sampleReplies || []).length === 0 ? (
                        <p className="py-4 text-sm text-[#57534E] dark:text-[#ABA397]">
                          This is a reference topic. Start a live community thread above to
                          receive replies from fellow devotees.
                        </p>
                      ) : (
                        (activeThread.sampleReplies || []).map((rep, i) => (
                          <div key={i} className="py-4 space-y-1.5">
                            <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{rep.authorName}</p>
                            <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{rep.body}</p>
                            {rep.sourceCitation && (
                              <p className="text-xs text-[#57534E] dark:text-[#ABA397] italic">
                                Source: {rep.sourceCitation}
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  ) : loadingRepliesFor === activeThread.id ? (
                    <p className="text-sm text-[#57534E] dark:text-[#ABA397]">Loading replies...</p>
                  ) : (
                    <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E]">
                      {activeLiveReplies.length === 0 ? (
                        <p className="py-4 text-sm text-[#57534E] dark:text-[#ABA397]">
                          No replies yet. Be the first devotee to respond thoughtfully.
                        </p>
                      ) : (
                        activeLiveReplies.map((rep) => (
                          <div key={rep.id} className="py-4 space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                              <span>
                                <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{rep.authorName}</strong> ·{' '}
                                {rep.createdAtLabel}
                              </span>
                              {userUid === rep.authorId && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteReply(activeThread.id, rep.id)}
                                  className="text-xs text-[#57534E] dark:text-[#ABA397] hover:text-[#991B1B]"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                            <p className="text-sm text-[#292524] dark:text-[#EAE0D0] leading-relaxed whitespace-pre-line">
                              {rep.body}
                            </p>
                            {rep.sourceCitation && (
                              <p className="text-xs text-[#57534E] dark:text-[#ABA397] italic">
                                Source: {rep.sourceCitation}
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Reply Composer for Live Threads */}
                  {!activeThread.isReference && (
                    <form onSubmit={handleSubmitReply} className="pt-2 space-y-3">
                      {!userUid ? (
                        <div className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6] dark:bg-[#131B2E] flex items-center justify-between gap-3">
                          <p className="text-xs text-[#44403C] dark:text-[#D1C6B5]">
                            Sign in with Google to respond to fellow devotees.
                          </p>
                          <button
                            type="button"
                            onClick={onSignIn}
                            className="px-4 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium whitespace-nowrap shrink-0"
                          >
                            Sign In
                          </button>
                        </div>
                      ) : (
                        <>
                          <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                            Offer a Respectful Reply
                          </label>
                          <textarea
                            rows={3}
                            required
                            minLength={BLUEPRINT_LIMITS.REPLY_BODY_MIN}
                            maxLength={BLUEPRINT_LIMITS.REPLY_BODY_MAX}
                            value={replyBody}
                            onChange={(e) => setReplyBody(e.target.value)}
                            placeholder="Amme Bhagavathi Saranam..."
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                          />
                          <input
                            type="text"
                            maxLength={BLUEPRINT_LIMITS.SOURCE_CITATION_MAX}
                            value={replyCitation}
                            onChange={(e) => setReplyCitation(e.target.value)}
                            placeholder="Optional Thottam or Kavu source..."
                            className="w-full px-3.5 py-2 rounded-lg text-xs bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={postingReply}
                            className="px-5 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors"
                          >
                            {postingReply ? 'Posting Reply...' : 'Post Reply'}
                          </button>
                        </>
                      )}
                    </form>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
