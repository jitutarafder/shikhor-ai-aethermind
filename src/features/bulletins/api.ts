import {
  AgriBulletinCreateInput,
  AgriBulletinItem,
  BulletinBanglaSuggestion,
  BulletinCategory,
  BulletinSyncResult,
} from './types';
import { getErrorMessage } from '../../lib/errors';

async function parseJson<T>(res: Response, fallback: string): Promise<T> {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(getErrorMessage(data, fallback));
  }
  return data as T;
}

export async function getActiveBulletinsApi(
  category?: string,
  breakingOnly = false
): Promise<AgriBulletinItem[]> {
  const query = new URLSearchParams();
  if (category) query.set('category', category);
  if (breakingOnly) query.set('breakingOnly', 'true');
  const url = `/api/v1/knowledge/bulletins${query.toString() ? `?${query.toString()}` : ''}`;
  const res = await fetch(url);
  return parseJson<AgriBulletinItem[]>(res, 'ব্রেকিং নিউজ লোড করা যায়নি।');
}

export async function getAdminBulletinsApi(token: string): Promise<AgriBulletinItem[]> {
  const res = await fetch('/api/v1/admin/bulletins', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<AgriBulletinItem[]>(res, 'বুলেটিন তালিকা লোড করা যায়নি।');
}

export async function createAdminBulletinApi(
  token: string,
  input: AgriBulletinCreateInput
): Promise<AgriBulletinItem> {
  const res = await fetch('/api/v1/admin/bulletins', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title_bn: input.titleBn,
      category: input.category,
      summary_bn: input.summaryBn,
      eligibility_bn: input.eligibilityBn || undefined,
      how_to_apply_bn: input.howToApplyBn || undefined,
      source_name: input.sourceName,
      source_url: input.sourceUrl || undefined,
      deadline_date: input.deadlineDate || undefined,
      is_breaking: input.isBreaking,
    }),
  });
  return parseJson<AgriBulletinItem>(res, 'ব্রেকিং নিউজ প্রকাশ করা যায়নি।');
}

export async function updateAdminBulletinApi(
  token: string,
  bulletinId: string,
  updates: {
    isActive?: boolean;
    isBreaking?: boolean;
    category?: BulletinCategory;
    titleBn?: string;
    summaryBn?: string;
    eligibilityBn?: string;
    howToApplyBn?: string;
    deadlineDate?: string;
  }
): Promise<AgriBulletinItem> {
  const res = await fetch(`/api/v1/admin/bulletins/${bulletinId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      is_active: updates.isActive,
      is_breaking: updates.isBreaking,
      category: updates.category,
      title_bn: updates.titleBn,
      summary_bn: updates.summaryBn,
      eligibility_bn: updates.eligibilityBn,
      how_to_apply_bn: updates.howToApplyBn,
      deadline_date: updates.deadlineDate,
    }),
  });
  return parseJson<AgriBulletinItem>(res, 'বুলেটিন আপডেট করা যায়নি।');
}

export async function suggestBulletinBanglaApi(
  token: string,
  bulletinId: string
): Promise<BulletinBanglaSuggestion> {
  const res = await fetch(`/api/v1/admin/bulletins/${bulletinId}/suggest-bangla`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<BulletinBanglaSuggestion>(
    res,
    'বাংলা সারসংক্ষেপ তৈরি করা যায়নি।'
  );
}

export async function syncOfficialBulletinDraftsApi(
  token: string,
  sourceIds?: string[]
): Promise<BulletinSyncResult> {
  const res = await fetch('/api/v1/admin/bulletins/sync-official', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(sourceIds ? { source_ids: sourceIds } : {}),
  });
  return parseJson<BulletinSyncResult>(
    res,
    'সরকারি পোর্টাল থেকে নোটিশ সংগ্রহ করা যায়নি।'
  );
}
