import {
  CropCase,
  CropFeedback,
  DistrictMeta,
  FeedbackType,
  SeasonalAdvisoryResponse,
} from './types';

export async function submitCropCaseApi(
  token: string,
  imageFile: File,
  cropType: string,
  symptoms?: string
): Promise<CropCase> {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('crop_type', cropType);
  if (symptoms) {
    formData.append('symptoms', symptoms);
  }

  const res = await fetch('/api/v1/crop-cases', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'ফসল যাচাইয়ে ত্রুটি ঘটেছে।');
  }

  return data;
}

export async function getMyCropCasesApi(token: string): Promise<CropCase[]> {
  const res = await fetch('/api/v1/crop-cases', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'ফসল হিস্ট্রি লোড করা যায়নি।');
  }

  return data;
}

export async function submitCropFeedbackApi(
  token: string,
  caseId: string,
  feedbackType: FeedbackType,
  comments?: string
): Promise<CropFeedback> {
  const res = await fetch(`/api/v1/crop-cases/${caseId}/feedback`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      feedback_type: feedbackType,
      comments,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'মতামত গ্রহণ ব্যর্থ হয়েছে।');
  }

  return data;
}

export async function sendCaseToExpertApi(
  token: string,
  caseId: string,
  notes?: string,
  additionalImage?: File
): Promise<CropCase> {
  const formData = new FormData();
  if (notes) {
    formData.append('notes', notes);
  }
  if (additionalImage) {
    formData.append('additional_image', additionalImage);
  }

  const res = await fetch(`/api/v1/crop-cases/${caseId}/send-to-expert`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'বিশেষজ্ঞের কাছে পাঠাতে ব্যর্থ হয়েছে।');
  }

  return data;
}

export async function predictCropDiseaseApi(
  imageFile: File,
  crop: string,
  symptoms?: string,
  threshold?: number
): Promise<import('./types').CropDiseasePredictionResult> {
  const formData = new FormData();
  formData.append('file', imageFile);
  formData.append('crop', crop);
  if (symptoms && symptoms.trim()) {
    formData.append('symptoms', symptoms.trim());
  }
  if (threshold !== undefined) {
    formData.append('threshold', threshold.toString());
  }

  const res = await fetch('/api/v1/crop-disease/predict', {
    method: 'POST',
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || data?.detail || 'রোগ সনাক্তকরণে সমস্যা হয়েছে।');
  }

  return data;
}

const SEASONAL_CACHE_KEY = 'shikhor_cached_seasonal_advisory_v1';

export async function getDistrictsApi(): Promise<DistrictMeta[]> {
  const res = await fetch('/api/v1/crop-cases/districts');
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'জেলার তালিকা লোড করা যায়নি।');
  }
  return data;
}

export async function getSeasonalAdvisoryApi(params?: {
  district?: string;
  season?: string;
  lat?: number;
  lon?: number;
  token?: string | null;
}): Promise<{ data: SeasonalAdvisoryResponse; fromOfflineCache: boolean }> {
  const query = new URLSearchParams();
  if (params?.district) query.set('district', params.district);
  if (params?.season) query.set('season', params.season);
  if (params?.lat !== undefined && params?.lon !== undefined && !params?.district) {
    query.set('lat', params.lat.toString());
    query.set('lon', params.lon.toString());
  }

  const headers: Record<string, string> = {};
  if (params?.token) {
    headers['Authorization'] = `Bearer ${params.token}`;
  }

  try {
    const url = `/api/v1/crop-cases/seasonal-advisory${query.toString() ? `?${query.toString()}` : ''}`;
    const res = await fetch(url, { headers });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error?.message || 'মৌসুমি পরামর্শ লোড করা যায়নি।');
    }
    try {
      localStorage.setItem(SEASONAL_CACHE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
    return { data, fromOfflineCache: false };
  } catch (err) {
    try {
      const cached = localStorage.getItem(SEASONAL_CACHE_KEY);
      if (cached) {
        return { data: JSON.parse(cached) as SeasonalAdvisoryResponse, fromOfflineCache: true };
      }
    } catch {
      // ignore parse errors
    }
    throw err;
  }
}


