import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Megaphone,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { getActiveBulletinsApi } from '../api';
import {
  AgriBulletinItem,
  BULLETIN_CATEGORY_LABELS,
  BulletinCategory,
} from '../types';
import { Badge } from '../../../components/ui/Badge';

const AUTO_SLIDE_INTERVAL_MS = 5000;

export const AgriBreakingNewsBanner: React.FC = () => {
  const [bulletins, setBulletins] = useState<AgriBulletinItem[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [filterCat, setFilterCat] = useState<BulletinCategory | 'all'>('all');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    getActiveBulletinsApi()
      .then(setBulletins)
      .catch(() => {
        // Silent fail when offline
      });
  }, []);

  const breakingList = bulletins.filter((b) => b.isBreaking);
  const tickerItems = breakingList.length > 0 ? breakingList : bulletins;

  // Auto-advance ticker when multiple items exist and user is not hovering/focusing/pausing or reading modal
  useEffect(() => {
    if (tickerItems.length <= 1 || isPaused || isInteracting || showModal) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((i) => (i + 1) % tickerItems.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [tickerItems.length, isPaused, isInteracting, showModal]);

  if (bulletins.length === 0) return null;

  const safeIdx = activeIdx % tickerItems.length;
  const current = tickerItems[safeIdx];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((i) => (i - 1 + tickerItems.length) % tickerItems.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((i) => (i + 1) % tickerItems.length);
  };

  const filteredModalList =
    filterCat === 'all'
      ? bulletins
      : bulletins.filter((b) => b.category === filterCat);

  return (
    <>
      {/* Calm, accessible breaking news bar (AGENTS.md Rule 23 & 24) */}
      <div
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsInteracting(false);
          }
        }}
        className="bg-leaf-100/80 border border-leaf-500/30 rounded-card p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-soft"
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <div className="px-2.5 py-1 rounded-lg bg-forest-900 text-canvas text-xs font-bold flex items-center gap-1.5 shrink-0">
            <Megaphone className="w-3.5 h-3.5 text-sun-300" />
            <span>ব্রেকিং নিউজ</span>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? 24 : -24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -24 : 24 }
                }
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="flex items-center gap-2 flex-wrap"
              >
                <Badge variant="info">
                  {BULLETIN_CATEGORY_LABELS[current.category] || current.category}
                </Badge>
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="text-left text-sm font-bold text-forest-900 hover:underline truncate max-w-full"
                >
                  {current.titleBn}
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {tickerItems.length > 1 && (
            <>
              <span className="text-xs font-medium text-ink-600 px-1.5 tabular-nums">
                {safeIdx + 1}/{tickerItems.length}
              </span>
              <button
                type="button"
                aria-label={isPaused ? 'স্বয়ংক্রিয় স্লাইড চালু করুন' : 'স্বয়ংক্রিয় স্লাইড থামান'}
                onClick={() => setIsPaused((p) => !p)}
                className="min-h-[44px] min-w-[44px] rounded-btn border border-line-200 bg-canvas flex items-center justify-center text-forest-900 hover:bg-surface"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="পূর্ববর্তী খবর"
                onClick={handlePrev}
                className="min-h-[44px] min-w-[44px] rounded-btn border border-line-200 bg-canvas flex items-center justify-center text-forest-900 hover:bg-surface"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="পরবর্তী খবর"
                onClick={handleNext}
                className="min-h-[44px] min-w-[44px] rounded-btn border border-line-200 bg-canvas flex items-center justify-center text-forest-900 hover:bg-surface"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="min-h-[44px] px-3.5 rounded-btn bg-forest-700 text-canvas text-xs font-semibold hover:bg-forest-900 transition-colors"
          >
            সব সুবিধা দেখুন ({bulletins.length})
          </button>
        </div>
      </div>

      {/* Modal with all bulletins + category filters */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="কৃষি ব্রেকিং নিউজ ও সরকারি সুবিধা"
          className="fixed inset-0 z-50 bg-ink-900/60 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-canvas rounded-card border border-line-200 max-w-3xl w-full max-h-[88vh] overflow-y-auto p-5 sm:p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line-200 pb-3">
              <div className="flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-forest-700" />
                <div>
                  <h3 className="text-lg font-bold text-forest-900">
                    কৃষি ব্রেকিং নিউজ ও সরকারি সুবিধা
                  </h3>
                  <p className="text-xs text-ink-600">
                    কৃষি ঋণ, সার ও বীজ প্রণোদনা, কৃষক কার্ড ও ভাতার অফিশিয়াল তথ্য
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="বন্ধ করুন"
                onClick={() => setShowModal(false)}
                className="min-h-[44px] min-w-[44px] rounded-btn flex items-center justify-center hover:bg-surface"
              >
                <X className="w-5 h-5 text-ink-600" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setFilterCat('all')}
                className={`min-h-[44px] px-3 rounded-btn text-xs font-semibold border ${
                  filterCat === 'all'
                    ? 'bg-forest-700 text-canvas border-forest-700'
                    : 'bg-canvas text-ink-900 border-line-200'
                }`}
              >
                সব ({bulletins.length})
              </button>
              {(Object.keys(BULLETIN_CATEGORY_LABELS) as BulletinCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`min-h-[44px] px-3 rounded-btn text-xs font-semibold border ${
                    filterCat === cat
                      ? 'bg-forest-700 text-canvas border-forest-700'
                      : 'bg-canvas text-ink-900 border-line-200'
                  }`}
                >
                  {BULLETIN_CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredModalList.length === 0 ? (
                <p className="text-xs text-ink-600 text-center py-6">
                  এই বিভাগে এখনো কোনো ঘোষণা নেই।
                </p>
              ) : (
                filteredModalList.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-line-200 bg-surface/60 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {b.isBreaking && <Badge variant="danger">ব্রেকিং</Badge>}
                          <Badge variant="info">
                            {BULLETIN_CATEGORY_LABELS[b.category] || b.category}
                          </Badge>
                          {b.deadlineDate && (
                            <span className="text-[11px] font-semibold text-danger-600">
                              শেষ তারিখ: {b.deadlineDate}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-forest-900">{b.titleBn}</h4>
                      </div>
                    </div>

                    <p className="text-xs text-ink-900 leading-relaxed">{b.summaryBn}</p>

                    {b.eligibilityBn && (
                      <p className="text-xs text-ink-600">
                        <strong className="text-forest-900">কারা পাবেন:</strong> {b.eligibilityBn}
                      </p>
                    )}
                    {b.howToApplyBn && (
                      <p className="text-xs text-ink-600">
                        <strong className="text-forest-900">আবেদন / যোগাযোগ:</strong>{' '}
                        {b.howToApplyBn}
                      </p>
                    )}

                    <div className="pt-2 border-t border-line-200/70 flex items-center justify-between gap-2 text-[11px] text-ink-600">
                      <span>উৎস: {b.sourceName}</span>
                      {b.sourceUrl && (
                        <a
                          href={b.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-forest-700 hover:underline"
                        >
                          <span>অফিশিয়াল লিংক</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
