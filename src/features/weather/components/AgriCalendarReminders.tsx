import React, { useEffect, useState } from 'react';
import {
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import {
  createWeatherReminderApi,
  deleteWeatherReminderApi,
  evaluateWeatherRemindersApi,
  getWeatherRemindersApi,
  updateWeatherReminderStatusApi,
} from '../api';
import { ActivityType, ReminderStatus, SuitabilityLevel, WeatherReminder } from '../types';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';

interface AgriCalendarRemindersProps {
  district: string;
  latitude: number;
  longitude: number;
}

const ACTIVITY_OPTIONS: { value: ActivityType; labelBn: string }[] = [
  { value: 'spraying', labelBn: 'বালাইনাশক/ভিটামিন স্প্রে' },
  { value: 'harvesting', labelBn: 'ফসল কাটা' },
  { value: 'irrigation', labelBn: 'জমিতে সেচ প্রদান' },
  { value: 'machinery', labelBn: 'কৃষি যন্ত্রপাতি পরিচালনা' },
];

const SUITABILITY_BADGES: Record<
  SuitabilityLevel,
  { label: string; variant: 'success' | 'warning' | 'danger' }
> = {
  suitable: { label: 'উপযুক্ত সময় ✅', variant: 'success' },
  caution: { label: 'সতর্কতা ⚠️', variant: 'warning' },
  unfavorable: { label: 'অনুপযোগী ❌', variant: 'danger' },
};

const STATUS_BADGES: Record<
  ReminderStatus,
  { label: string; variant: 'info' | 'success' | 'neutral' | 'warning' }
> = {
  active: { label: 'সক্রিয় (অপেক্ষমাণ)', variant: 'info' },
  triggered: { label: 'রিমাইন্ডার পাঠানো হয়েছে', variant: 'success' },
  completed: { label: 'সম্পন্ন', variant: 'neutral' },
  cancelled: { label: 'বাতিল', variant: 'warning' },
};

export const AgriCalendarReminders: React.FC<AgriCalendarRemindersProps> = ({
  district,
  latitude,
  longitude,
}) => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  const [reminders, setReminders] = useState<WeatherReminder[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];
  const [titleBn, setTitleBn] = useState('');
  const [cropName, setCropName] = useState('');
  const [activityType, setActivityType] = useState<ActivityType>('spraying');
  const [targetDate, setTargetDate] = useState(todayIso);
  const [notes, setNotes] = useState('');

  const loadAndEvaluate = async (runEvaluate = false) => {
    if (!token) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      if (runEvaluate) {
        const res = await evaluateWeatherRemindersApi(token);
        setReminders(res.reminders);
        if (res.notificationsDispatched > 0) {
          setFeedbackMsg(
            `✅ ${res.notificationsDispatched}টি কাজের উপযুক্ত আবহাওয়ার ইন-অ্যাপ রিমাইন্ডার পাঠানো হয়েছে!`
          );
          queryClient.invalidateQueries({ queryKey: ['notifications'] });
        } else if (res.checkedCount > 0) {
          setFeedbackMsg('আবহাওয়া যাচাই সম্পন্ন হয়েছে। অনুকূল সময় এলে স্বয়ংক্রিয় রিমাইন্ডার পাবেন।');
        }
      } else {
        const list = await getWeatherRemindersApi(token);
        setReminders(list);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'রিমাইন্ডার লোড করা যায়নি।');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadAndEvaluate(true);
    }
  }, [token]);

  const handleEvaluateClick = async () => {
    if (!token) return;
    setIsEvaluating(true);
    setFeedbackMsg(null);
    setErrorMsg(null);
    try {
      const res = await evaluateWeatherRemindersApi(token);
      setReminders(res.reminders);
      if (res.notificationsDispatched > 0) {
        setFeedbackMsg(
          `✅ ${res.notificationsDispatched}টি উপযুক্ত কাজের ইন-অ্যাপ নোটিফিকেশন পাঠানো হয়েছে!`
        );
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
      } else {
        setFeedbackMsg(
          res.checkedCount === 0
            ? 'যাচাই করার জন্য কোনো সক্রিয় রিমাইন্ডার নেই।'
            : 'সক্রিয় রিমাইন্ডারগুলো যাচাই করা হয়েছে — এখনো উপযুক্ত আবহাওয়ার উইন্ডো আসেনি।'
        );
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'যাচাই ব্যর্থ হয়েছে।');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !titleBn.trim()) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await createWeatherReminderApi(
        {
          titleBn: titleBn.trim(),
          cropName: cropName.trim() || undefined,
          activityType,
          targetDate,
          district,
          latitude,
          longitude,
          notes: notes.trim() || undefined,
        },
        token
      );
      setTitleBn('');
      setCropName('');
      setNotes('');
      setShowForm(false);
      await loadAndEvaluate(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'রিমাইন্ডার যোগ করা যায়নি।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, status: ReminderStatus) => {
    if (!token) return;
    setErrorMsg(null);
    try {
      const updated = await updateWeatherReminderStatusApi(id, status, token);
      setReminders((prev) => prev.map((r) => (r.id === id ? updated : r)));
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'অবস্থা আপডেট করা যায়নি।');
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    setErrorMsg(null);
    try {
      await deleteWeatherReminderApi(id, token);
      setReminders((prev) => prev.filter((r) => r.id !== id));
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'রিমাইন্ডার মুছে ফেলা যায়নি।');
    }
  };

  return (
    <Card variant="outlined" className="p-5 sm:p-6 space-y-5 bg-canvas">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-btn bg-leaf-100 text-forest-700 flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-forest-900">
              কৃষি ক্যালেন্ডার ও আবহাওয়া রিমাইন্ডার
            </h2>
            <p className="text-xs text-ink-600">
              ফসল কাটা বা স্প্রে করার তারিখ নির্ধারণ করুন — আবহাওয়া অনুকূল হলেই ইন-অ্যাপ রিমাইন্ডার পাবেন।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleEvaluateClick}
            disabled={isEvaluating || isLoading}
          >
            <RefreshCw className={`w-4 h-4 mr-1.5 ${isEvaluating ? 'animate-spin' : ''}`} />
            <span>আবহাওয়া যাচাই করুন</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowForm((v) => !v)}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            <span>নতুন রিমাইন্ডার</span>
          </Button>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-3 rounded-xl bg-leaf-100/70 border border-leaf-500/30 text-xs font-medium text-forest-900 flex items-center gap-2">
          <BellRing className="w-4 h-4 text-forest-700 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs font-medium text-danger-600">
          {errorMsg}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="p-4 rounded-xl bg-surface border border-line-200 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                কাজের ধরন *
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as ActivityType)}
                className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
              >
                {ACTIVITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.labelBn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                সম্ভাব্য তারিখ *
              </label>
              <input
                type="date"
                required
                min={todayIso}
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                কাজের শিরোনাম *
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                placeholder="যেমন: বোরো ধানের জমিতে স্প্রে"
                value={titleBn}
                onChange={(e) => setTitleBn(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                ফসলের নাম (ঐচ্ছিক)
              </label>
              <input
                type="text"
                maxLength={80}
                placeholder="যেমন: ধান, আলু, টমেটো"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-900 mb-1.5">
              অতিরিক্ত নোট (ঐচ্ছিক) — নির্বাচিত এলাকা: {district}
            </label>
            <input
              type="text"
              maxLength={500}
              placeholder="যেমন: সকাল ৯টার আগে কাজ শেষ করতে হবে"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowForm(false)}
            >
              বাতিল
            </Button>
            <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
              রিমাইন্ডার সংরক্ষণ করুন
            </Button>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="py-8 flex items-center justify-center text-xs text-ink-600 gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
          <span>ক্যালেন্ডার রিমাইন্ডার লোড হচ্ছে...</span>
        </div>
      ) : reminders.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-surface border border-dashed border-line-200 text-xs text-ink-600">
          এখনো কোনো কৃষি ক্যালেন্ডার রিমাইন্ডার যোগ করা হয়নি। উপরে <strong>“নতুন রিমাইন্ডার”</strong> বাটনে ক্লিক করে স্প্রে বা ফসল কাটার তারিখ নির্ধারণ করুন।
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {reminders.map((r) => {
            const actLabel =
              ACTIVITY_OPTIONS.find((a) => a.value === r.activityType)?.labelBn || r.activityType;
            const statusInfo = STATUS_BADGES[r.status];
            const suitInfo = r.lastSuitability ? SUITABILITY_BADGES[r.lastSuitability] : null;

            return (
              <div
                key={r.id}
                className="p-4 rounded-xl border border-line-200 bg-surface/60 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-forest-900">{r.titleBn}</h3>
                      <p className="text-xs text-ink-600 mt-0.5">
                        {actLabel}
                        {r.cropName ? ` • ${r.cropName}` : ''}
                        {r.district ? ` • ${r.district}` : ''}
                      </p>
                    </div>
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-canvas border border-line-200 font-medium text-ink-900">
                      📅 {r.targetDate}
                    </span>
                    {suitInfo && <Badge variant={suitInfo.variant}>{suitInfo.label}</Badge>}
                  </div>

                  {r.notes && <p className="text-xs text-ink-600">{r.notes}</p>}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-line-200/70">
                  {(r.status === 'active' || r.status === 'triggered') && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(r.id, 'completed')}
                        className="min-h-[44px] px-3 rounded-lg text-xs font-medium text-forest-700 hover:bg-leaf-100 flex items-center gap-1 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>সম্পন্ন</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(r.id, 'cancelled')}
                        className="min-h-[44px] px-3 rounded-lg text-xs font-medium text-ink-600 hover:bg-soil-100 flex items-center gap-1 transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>বাতিল</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    aria-label="রিমাইন্ডার মুছুন"
                    className="min-h-[44px] px-3 rounded-lg text-xs font-medium text-danger-600 hover:bg-danger-600/10 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>মুছুন</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};
