export type BulletinCategory =
  | 'krishi_loan'
  | 'subsidy_fertilizer'
  | 'krishok_card'
  | 'allowance'
  | 'emergency';

export const BULLETIN_CATEGORY_LABELS: Record<BulletinCategory, string> = {
  krishi_loan: 'কৃষি ঋণ',
  subsidy_fertilizer: 'সার ও বীজ প্রণোদনা',
  krishok_card: 'কৃষক কার্ড',
  allowance: 'ভাতা ও সহায়তা',
  emergency: 'জরুরি ঘোষণা',
};

export interface AgriBulletinItem {
  id: string;
  titleBn: string;
  category: BulletinCategory;
  summaryBn: string;
  eligibilityBn?: string | null;
  howToApplyBn?: string | null;
  sourceName: string;
  sourceUrl?: string | null;
  deadlineDate?: string | null;
  isBreaking: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface AgriBulletinCreateInput {
  titleBn: string;
  category: BulletinCategory;
  summaryBn: string;
  eligibilityBn?: string;
  howToApplyBn?: string;
  sourceName: string;
  sourceUrl?: string;
  deadlineDate?: string;
  isBreaking: boolean;
}

export interface BulletinSourceStatus {
  sourceId: string;
  sourceName: string;
  ok: boolean;
  fetchedCount: number;
  error?: string | null;
}

export interface BulletinSyncResult {
  fetchedCount: number;
  createdDraftsCount: number;
  skippedDuplicatesCount: number;
  sourceResults: BulletinSourceStatus[];
}

export interface BulletinBanglaSuggestion {
  titleBn: string;
  summaryBn: string;
  usedAi: boolean;
}
