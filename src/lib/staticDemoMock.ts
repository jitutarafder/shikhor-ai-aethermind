/**
 * Static Round 1 Frontend Prototype Mock Data (Aethermind 2026 Rule 3.2 & 5.3).
 * Provides realistic UI preview responses when deployed as a static frontend-only prototype.
 */

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

const DEMO_BULLETINS = [
  {
    id: 'demo-b1',
    titleBn: 'রবি মৌসুমে ক্ষুদ্র কৃষকদের বিনামূল্যে সার ও বীজ প্রণোদনা',
    category: 'subsidy_fertilizer',
    summaryBn:
      'সরকার প্রতি মৌসুমে ক্ষুদ্র ও প্রান্তিক কৃষকদের মাঝে বিনামূল্যে বীজ ও সার প্রণোদনা দিয়ে থাকে। ইউনিয়ন বা উপজেলা কৃষি অফিসে যোগাযোগ করুন।',
    eligibilityBn: 'ক্ষুদ্র ও প্রান্তিক কৃষক (উপজেলা কৃষি অফিসের তালিকাভুক্ত)।',
    howToApplyBn: 'NID ও কৃষক কার্ড নিয়ে স্থানীয় উপ-সহকারী কৃষি কর্মকর্তার সাথে যোগাযোগ করুন।',
    sourceName: 'কৃষি মন্ত্রণালয় (MoA)',
    sourceUrl: 'https://moa.gov.bd',
    deadlineDate: '২০২৬-১২-৩১',
    isBreaking: true,
    isActive: true,
    createdAt: '2026-12-01T06:00:00Z',
  },
  {
    id: 'demo-b2',
    titleBn: 'স্বল্প সুদে কৃষি ও শস্য ঋণ নির্দেশিকা (বাংলাদেশ কৃষি ব্যাংক)',
    category: 'krishi_loan',
    summaryBn:
      'শস্য ও মৎস্য চাষে নির্ধারিত নীতিমালার আওতায় স্বল্প সুদে কৃষি ঋণ দেওয়া হয়।',
    eligibilityBn: 'প্রকৃত কৃষক (জমির কাগজ বা বর্গাচাষি প্রত্যয়নসহ)।',
    howToApplyBn: 'নিকটস্থ বাংলাদেশ কৃষি ব্যাংক, সোনালী ব্যাংক বা অগ্রণী ব্যাংক শাখায় আবেদন করুন।',
    sourceName: 'বাংলাদেশ কৃষি ব্যাংক (BKB)',
    sourceUrl: 'https://krishibank.org.bd',
    deadlineDate: null,
    isBreaking: true,
    isActive: true,
    createdAt: '2026-12-02T06:00:00Z',
  },
  {
    id: 'demo-b3',
    titleBn: 'কৃষক কার্ড ও কৃষি তথ্য সেবা (হেল্পলাইন ১৬১২৩)',
    category: 'krishok_card',
    summaryBn:
      'সরকারি সার, বীজ ও যন্ত্র ভর্তুকির জন্য কৃষক কার্ড থাকা জরুরি। যেকোনো তথ্যের জন্য ১৬১২৩ নম্বরে কল করুন।',
    eligibilityBn: 'বাংলাদেশের নিবন্ধিত কৃষক।',
    howToApplyBn: 'উপজেলা কৃষি অফিস থেকে ফরম সংগ্রহ করে NID ও ছবিসহ জমা দিন।',
    sourceName: 'কৃষি তথ্য সার্ভিস (AIS)',
    sourceUrl: 'https://ais.gov.bd',
    deadlineDate: null,
    isBreaking: false,
    isActive: true,
    createdAt: '2026-12-03T06:00:00Z',
  },
];

const DEMO_CROP_LISTINGS = [
  {
    id: 'demo-crop-1',
    farmerId: 'demo-farmer-1',
    farmerName: 'কৃষক করিম',
    cropName: 'বোরো ধান ব্রি-২৮',
    category: 'paddy',
    quantity: 80,
    quantityUnit: 'maund',
    pricePerUnit: 1250,
    expectedHarvestDate: '2026-12-20',
    district: 'বগুড়া',
    upazila: 'শেরপুর',
    description: 'শুকনো ও পরিষ্কার গ্রেড-এ বোরো ধান',
    status: 'active',
    createdAt: '2026-12-01T08:00:00Z',
  },
  {
    id: 'demo-crop-2',
    farmerId: 'demo-farmer-2',
    farmerName: 'কৃষক রহিম',
    cropName: 'মিনিকেট ধান',
    category: 'paddy',
    quantity: 50,
    quantityUnit: 'maund',
    pricePerUnit: 1400,
    expectedHarvestDate: '2026-12-22',
    district: 'দিনাজপুর',
    upazila: 'বীরগঞ্জ',
    description: 'উন্নত মানের শুকনো মিনিকেট ধান',
    status: 'active',
    createdAt: '2026-12-02T08:00:00Z',
  },
  {
    id: 'demo-crop-3',
    farmerId: 'demo-farmer-3',
    farmerName: 'কৃষক জব্বার',
    cropName: 'ডায়মন্ড আলু',
    category: 'potato',
    quantity: 1200,
    quantityUnit: 'kg',
    pricePerUnit: 32,
    expectedHarvestDate: '2026-12-25',
    district: 'মুন্সিগঞ্জ',
    upazila: 'সদর',
    description: 'তাজা বাছাইকৃত আলু',
    status: 'active',
    createdAt: '2026-12-03T08:00:00Z',
  },
];

const DEMO_EQUIPMENT = [
  {
    id: 'demo-eq-1',
    ownerId: 'demo-owner-1',
    ownerName: 'আলম এগ্রো সার্ভিস',
    isOwnerVerified: true,
    name: 'কুবোটা পাওয়ার টিলার (১২ হর্স)',
    equipmentType: 'power_tiller',
    description: 'জমি চাষের জন্য প্রস্তুত ডিজেল পাওয়ার টিলার।',
    priceAmount: 650,
    priceUnit: 'per_hour',
    district: 'বগুড়া',
    upazila: 'শেরপুর',
    serviceRadiusKm: 15,
    isAvailable: true,
    isPaused: false,
    approximateLat: 24.85,
    approximateLon: 89.37,
    averageRating: 4.8,
    reviewCount: 14,
    createdAt: '2026-12-01T08:00:00Z',
    ranking: {
      priceScore: 0.1,
      distanceScore: 0.33,
      rankingScore: 0.18,
      distanceKm: 2.4,
    },
  },
  {
    id: 'demo-eq-2',
    ownerId: 'demo-owner-2',
    ownerName: 'সবুজ যন্ত্র ভাণ্ডার',
    isOwnerVerified: true,
    name: 'ইয়ানমার কম্বাইন হারভেস্টার',
    equipmentType: 'harvester',
    description: 'দ্রুত ধান কাটা ও মাড়াইয়ের জন্য আধুনিক হারভেস্টার।',
    priceAmount: 2500,
    priceUnit: 'per_acre',
    district: 'বগুড়া',
    upazila: 'সদর',
    serviceRadiusKm: 25,
    isAvailable: true,
    isPaused: false,
    approximateLat: 24.87,
    approximateLon: 89.39,
    averageRating: 4.6,
    reviewCount: 9,
    createdAt: '2026-12-02T08:00:00Z',
    ranking: {
      priceScore: 0.3,
      distanceScore: 0.42,
      rankingScore: 0.34,
      distanceKm: 4.8,
    },
  },
];

const DEMO_KNOWLEDGE = [
  {
    id: 'demo-k-1',
    cropType: 'paddy',
    category: 'disease',
    titleBn: 'ধানের ব্লাস্ট রোগ প্রতিরোধ ও নিরাপদ ব্যবস্থাপনা',
    titleEn: 'Rice Blast Prevention',
    summaryBn: 'নাইট্রোজেন সার পরিমিত ব্যবহার ও আক্রান্ত জমিতে পানি ধরে রাখা জরুরি।',
    contentBn:
      'ধানের পাতায় চোখ আকৃতির দাগ দেখা গেলে অতিরিক্ত ইউরিয়া প্রয়োগ বন্ধ করুন এবং স্থানীয় SAAO-এর পরামর্শ নিন।',
    recommendedPracticesBn: 'সুষম পটাশ সার প্রয়োগ ও পরিচ্ছন্ন জমি ব্যবস্থাপনা।',
    version: 1,
    publishedAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
];

export function installStaticDemoFetch(): void {
  const originalFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    let parsed: URL;
    try {
      parsed = new URL(urlStr, window.location.origin);
    } catch {
      return originalFetch(input, init);
    }
    if (parsed.origin !== window.location.origin || !parsed.pathname.startsWith('/api/v1/')) {
      return originalFetch(input, init);
    }

    const path = parsed.pathname;

    // Auth endpoints for static Vercel prototype preview
    if (path === '/api/v1/auth/login' || path === '/api/v1/auth/register') {
      let phone = '01712345678';
      let fullName = 'কৃষক করিম (ডেমো)';
      let role: 'farmer' | 'owner' | 'buyer' | 'expert' | 'admin' = 'farmer';
      try {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        if (body.phone) phone = String(body.phone);
        if (body.full_name) fullName = String(body.full_name);
        if (body.role && ['farmer', 'owner', 'buyer', 'expert', 'admin'].includes(body.role)) {
          role = body.role;
        } else if (phone.endsWith('0000')) {
          role = 'admin';
          fullName = 'অ্যাডমিন (ডেমো)';
        } else if (phone.endsWith('1111')) {
          role = 'buyer';
          fullName = 'প্রো ক্রেতা (ডেমো)';
        } else if (phone.endsWith('2222')) {
          role = 'owner';
          fullName = 'যন্ত্র মালিক (ডেমো)';
        } else if (phone.endsWith('3333')) {
          role = 'expert';
          fullName = 'কৃষি বিশেষজ্ঞ (ডেমো)';
        }
      } catch {
        // Use default demo farmer
      }
      const demoUser = {
        id: `demo-user-${role}`,
        phone,
        email: `${role}@shikhor.demo`,
        fullName,
        role,
        isActive: true,
        isVerified: true,
        isEmailVerified: true,
        isNidVerified: true,
        nidVerificationStatus: 'approved',
        hasProfile: true,
      };
      localStorage.setItem('shikhor_static_demo_user', JSON.stringify(demoUser));
      return jsonResponse({
        accessToken: `demo-access-token-${role}`,
        refreshToken: `demo-refresh-token-${role}`,
      });
    }

    if (path === '/api/v1/auth/me') {
      const saved = localStorage.getItem('shikhor_static_demo_user');
      if (saved) {
        return jsonResponse(JSON.parse(saved));
      }
      return jsonResponse({
        id: 'demo-user-farmer',
        phone: '01712345678',
        email: 'farmer@shikhor.demo',
        fullName: 'কৃষক করিম (ডেমো)',
        role: 'farmer',
        isActive: true,
        isVerified: true,
        isEmailVerified: true,
        isNidVerified: true,
        nidVerificationStatus: 'approved',
        hasProfile: true,
      });
    }

    if (path === '/api/v1/auth/logout') {
      localStorage.removeItem('shikhor_static_demo_user');
      return jsonResponse({ ok: true });
    }

    if (path === '/api/v1/knowledge/bulletins') return jsonResponse(DEMO_BULLETINS);
    if (path === '/api/v1/admin/bulletins') return jsonResponse(DEMO_BULLETINS);
    if (path === '/api/v1/crop-listings' || path === '/api/v1/crop-listings/my') {
      return jsonResponse(DEMO_CROP_LISTINGS);
    }
    if (path === '/api/v1/crop-listings/orders/me' || path === '/api/v1/crop-listings/orders/my') {
      return jsonResponse([]);
    }
    if (path === '/api/v1/crop-listings/orders' && init?.method === 'POST') {
      let body: Record<string, unknown> = {};
      try {
        body = init.body ? JSON.parse(String(init.body)) : {};
      } catch {
        // ignore
      }
      const qty = Number(body.quantity_ordered || 1);
      const totalBdt = Math.round(qty * 1250);
      return jsonResponse(
        {
          id: `demo-order-${Date.now()}`,
          cropListingId: String(body.crop_listing_id || 'demo-crop-1'),
          buyerId: 'demo-user-buyer',
          farmerId: 'demo-farmer-1',
          cropName: 'বোরো ধান ব্রি-২৮',
          quantityOrdered: qty,
          quantityUnit: 'maund',
          totalAmountPaisa: totalBdt * 100,
          amountBdt: totalBdt,
          platformFeePaisa: Math.round(totalBdt * 2),
          platformFeeBdt: Math.round(totalBdt * 0.02),
          currency: 'BDT',
          gateway: String(body.gateway || 'bkash'),
          paymentStatus: 'pending_verification',
          orderStatus: 'pending_payment',
          idempotencyKey: String(body.idempotency_key || 'demo-idem'),
          gatewayPaymentId: 'DEMO-PAY-101',
          gatewayTrxId: null,
          deliveryNote: body.delivery_note ? String(body.delivery_note) : null,
          createdAt: new Date().toISOString(),
        },
        201
      );
    }
    if (path.startsWith('/api/v1/crop-listings/orders/') && path.endsWith('/verify-payment')) {
      return jsonResponse({
        id: path.split('/')[5] || 'demo-order-1',
        cropListingId: 'demo-crop-1',
        buyerId: 'demo-user-buyer',
        farmerId: 'demo-farmer-1',
        cropName: 'বোরো ধান ব্রি-২৮',
        quantityOrdered: 2,
        quantityUnit: 'maund',
        totalAmountPaisa: 250000,
        amountBdt: 2500,
        platformFeePaisa: 5000,
        platformFeeBdt: 50,
        currency: 'BDT',
        gateway: 'bkash',
        paymentStatus: 'paid',
        orderStatus: 'confirmed',
        idempotencyKey: 'demo-idem',
        gatewayPaymentId: 'DEMO-PAY-101',
        gatewayTrxId: 'TRX-BK-DEMO2026',
        deliveryNote: 'নিজে সংগ্রহ (৳০ ডেলিভারি চার্জ • শেরপুর, বগুড়া)',
        createdAt: new Date().toISOString(),
      });
    }
    if (path === '/api/v1/crop-listings/saved-searches') return jsonResponse([]);
    if (path === '/api/v1/payments/subscriptions' && init?.method === 'POST') {
      return jsonResponse(
        {
          id: 'demo-sub-1',
          userId: 'demo-user-buyer',
          tier: 'buyer_pro',
          tierLabelBn: 'ভেরিফায়েড প্রো ক্রেতা (৳৩০০/মাস)',
          pricePaisa: 30000,
          priceBdt: 300,
          currency: 'BDT',
          gateway: 'bkash',
          status: 'pending_payment',
          gatewayTrxId: null,
          startsAt: null,
          expiresAt: null,
          createdAt: new Date().toISOString(),
        },
        201
      );
    }
    if (path.startsWith('/api/v1/payments/subscriptions/') && path.endsWith('/verify')) {
      return jsonResponse({
        id: 'demo-sub-1',
        userId: 'demo-user-buyer',
        tier: 'buyer_pro',
        tierLabelBn: 'ভেরিফায়েড প্রো ক্রেতা (৳৩০০/মাস)',
        pricePaisa: 30000,
        priceBdt: 300,
        currency: 'BDT',
        gateway: 'bkash',
        status: 'active',
        gatewayTrxId: 'TRX-BK-PRO2026',
        startsAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
        createdAt: new Date().toISOString(),
      });
    }
    if (path === '/api/v1/equipment' || path === '/api/v1/equipment/my') {
      return jsonResponse(DEMO_EQUIPMENT);
    }
    if (path === '/api/v1/knowledge') {
      return jsonResponse({
        articles: DEMO_KNOWLEDGE,
        totalCount: DEMO_KNOWLEDGE.length,
        latestVersion: 1,
        syncedAt: new Date().toISOString(),
      });
    }
    if (path === '/api/v1/notifications/unread-count') return jsonResponse({ unreadCount: 1 });
    if (path === '/api/v1/notifications') {
      return jsonResponse([
        {
          id: 'demo-notif-1',
          title: 'নতুন কৃষি সুবিধা: রবি মৌসুমে সার ও বীজ প্রণোদনা',
          message: 'উপজেলা কৃষি অফিসের মাধ্যমে বিনামূল্যে সার ও বীজ বিতরণ চলছে।',
          notificationType: 'agri_bulletin',
          link: '/',
          isRead: false,
          createdAt: new Date().toISOString(),
        },
      ]);
    }
    if (path === '/api/v1/payments/subscriptions/me') return jsonResponse(null);
    if (path === '/api/v1/crop-cases/districts') {
      return jsonResponse([
        { nameBn: 'বগুড়া', nameEn: 'Bogura', zone: 'barind', zoneBn: 'বরেন্দ্র অঞ্চল' },
        { nameBn: 'দিনাজপুর', nameEn: 'Dinajpur', zone: 'northern', zoneBn: 'উত্তরাঞ্চল' },
        { nameBn: 'রাজশাহী', nameEn: 'Rajshahi', zone: 'barind', zoneBn: 'বরেন্দ্র অঞ্চল' },
        { nameBn: 'ঢাকা', nameEn: 'Dhaka', zone: 'central', zoneBn: 'মধ্যাঞ্চল' },
      ]);
    }
    if (path === '/api/v1/crop-cases/seasonal-advisory') {
      return jsonResponse({
        districtBn: 'বগুড়া',
        districtEn: 'Bogura',
        zone: 'barind',
        zoneBn: 'বরেন্দ্র ও করতোয়া অববাহিকা',
        soilTypeBn: 'দোআঁশ ও এঁটেল-দোআঁশ মাটি',
        climateNoteBn: 'রবি ও বোরো মৌসুমে আলু, ধান ও সবজি চাষের জন্য উপযোগী।',
        season: 'boro',
        seasonBn: 'বোরো মৌসুম',
        seasonMonthsBn: 'নভেম্বর – মে',
        autoDetectedSeason: true,
        recommendedCrops: [
          {
            cropBn: 'বোরো ধান (ব্রি ধান-২৮ / ২৯ / ৮৯)',
            varietiesBn: 'ব্রি ধান-৮৯, ব্রি ধান-৯২, ব্রি ধান-২৮',
            sowingWindowBn: 'নভেম্বর – ডিসেম্বর (বীজতলা)',
            noteBn: 'শীত সহনশীল জাত ও পরিমিত সেচ ব্যবস্থাপনা অনুসরণ করুন।',
          },
          {
            cropBn: 'গোল আলু ও সরিষা',
            varietiesBn: 'ডায়মন্ড, কার্ডিনাল, বারি সরিষা-১৪',
            sowingWindowBn: 'নভেম্বর – ডিসেম্বর',
            noteBn: 'নাবি ধসা রোগ প্রতিরোধে আবহাওয়া পূর্বাভাস দেখে পরিচর্যা করুন।',
          },
        ],
        careChecklistBn: [
          'বীজতলায় ঠাণ্ডাজনিত ক্ষতি এড়াতে রাতে হালকা পানি ধরে রাখুন।',
          'সুষম মাত্রায় ইউরিয়া, টিএসপি ও পটাশ সার ব্যবহার করুন।',
        ],
        seasonalRisksBn: [
          'ঘন কুয়াশা ও শৈত্যপ্রবাহে ধানের চারা ও আলুতে ছত্রাকজনিত রোগের ঝুঁকি।',
        ],
        reviewedSource: 'BRRI ও BARC অনুমোদিত মৌসুমি গাইড (Round 1 প্রোটোটাইপ)',
        suitabilityLevel: 'high',
        suitabilityLabelBn: 'উচ্চ উপযোগী',
        suitabilityMapUrl: '/maps/barc_boro_suitability.jpg',
        locationSource: 'default',
        disclaimer: 'এটি সিদ্ধান্ত সহায়ক পরামর্শ; জরুরি রোগের ক্ষেত্রে স্থানীয় SAAO-এর পরামর্শ নিন।',
      });
    }
    if (path === '/api/v1/weather/reminders') return jsonResponse([]);
    if (path === '/api/v1/weather/check-alerts') return jsonResponse({ alerts: [] });
    if (path === '/api/v1/weather/machinery-advisory') return jsonResponse({ advisories: [] });
    if (path === '/api/v1/weather/plan') {
      return jsonResponse({
        location: {
          district: 'বগুড়া',
          upazila: 'শেরপুর',
          approximateLat: 24.85,
          approximateLon: 89.37,
        },
        facts: {
          timestamp: new Date().toISOString(),
          temperatureC: 24,
          feelsLikeC: 25,
          relativeHumidity: 68,
          precipitationProbability: 15,
          precipitationMm: 0,
          windSpeedKmh: 9,
          windGustKmh: 14,
          weatherCode: 1,
          weatherDescriptionBn: 'হালকা রৌদ্রোজ্জ্বল ও অনুকূল আবহাওয়া',
        },
        activityWindows: [
          {
            activityType: 'irrigation',
            titleBn: 'সেচ ও সার প্রয়োগ',
            suitability: 'suitable',
            reasonSummaryBn: 'আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা কম এবং বাতাস স্বাভাবিক।',
            guidanceBn: 'সকাল বা বিকেলে জমিতে পরিমিত সেচ ও উপরি সার প্রয়োগ করা যাবে।',
            riskFactors: [],
          },
          {
            activityType: 'spraying',
            titleBn: 'কীটনাশক / বালাইনাশক স্প্রে',
            suitability: 'suitable',
            reasonSummaryBn: 'বাতাসের গতিবেগ ১০ কিমি/ঘণ্টার নিচে থাকায় স্প্রে করার উপযুক্ত সময়।',
            guidanceBn: 'বিকেলে হালকা রোদে অনুমোদিত মাত্রায় স্প্রে করুন।',
            riskFactors: [],
          },
        ],
        threeDayForecast: [],
        equipmentWarnings: [],
        providerName: 'Static Round 1 Prototype',
        attribution: 'Open-Meteo / Weather Adapter (Preview)',
        providerTimestamp: new Date().toISOString(),
        isStale: false,
        staleReason: null,
      });
    }
    if (path === '/api/v1/jobs/stats') {
      return jsonResponse({ pending: 1, processing: 0, completed: 4, failed: 0, dlq: 0 });
    }
    if (path === '/api/v1/pilot/config') {
      return jsonResponse({
        pilot_name: 'Shikhor AI Bogura & Dinajpur Pilot',
        pilot_phase: 'Round 1 Prototype',
        approved_districts: [
          { code: 'bogura', name_bn: 'বগুড়া', name_en: 'Bogura', focus: 'ধান ও আলু' },
          { code: 'dinajpur', name_bn: 'দিনাজপুর', name_en: 'Dinajpur', focus: 'ধান ও ভুট্টা' },
        ],
        approved_crops: [
          { code: 'paddy', name_bn: 'ধান', season: 'বোরো / আমন' },
          { code: 'potato', name_bn: 'আলু', season: 'রবি' },
        ],
        onboarding_checklist: [
          { step: 'জেলা নির্বাচন', desc_bn: 'আপনার জেলা ও মৌসুম সেট করুন।' },
        ],
        ai_limitations_notice: 'AI পরামর্শ সিদ্ধান্ত সহায়ক; জরুরি রোগের ক্ষেত্রে SAAO-এর সাথে পরামর্শ করুন।',
      });
    }
    if (path === '/api/v1/pilot/metrics') {
      return jsonResponse({
        totalRegisteredFarmers: 6,
        totalCropCasesSubmitted: 4,
        goNoGoReadiness: 'pilot_ready',
      });
    }
    if (path === '/api/v1/expert/cases/pending') {
      return jsonResponse([
        {
          id: 'demo-exp-case-1',
          userId: 'demo-farmer-1',
          cropType: 'paddy',
          symptomsDescription: 'ধানের পাতার কিনারা শুকিয়ে হলুদ হয়ে যাচ্ছে ও বাদামি দাগ দেখা যাচ্ছে।',
          imageFilename: '/demo-crops/demo_rice_leaf.jpg',
          status: 'uncertain',
          possibleCondition: 'সম্ভাব্য পাতা পোড়া / ব্লাস্ট (বিশেষজ্ঞ যাচাই প্রয়োজন)',
          confidence: 0.48,
          confidenceBand: 'low',
          reasonSummary: ['এআই কনফিডেন্স ৫০%-এর নিচে থাকায় কৃষি বিশেষজ্ঞের কাছে পাঠানো হয়েছে।'],
          primarySolution: 'সুষম সার ও পানি ব্যবস্থাপনা বজায় রাখুন।',
          guidance: ['আক্রান্ত পাতা সংগ্রহ করে পরীক্ষা করুন', 'অতিরিক্ত ইউরিয়া প্রয়োগ বন্ধ রাখুন'],
          escalationRecommended: true,
          modelVersion: 'shikhor-vision-v1',
          disclaimer: 'সিদ্ধান্ত সহায়ক এআই ফলাফল; চূড়ান্ত পরামর্শের জন্য বিশেষজ্ঞ পর্যালোচনা চলছে।',
          isReviewedByExpert: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 'demo-exp-case-2',
          userId: 'demo-farmer-2',
          cropType: 'potato',
          symptomsDescription: 'কুয়াশার পর আলু গাছের নিচের পাতায় কালচে পচন দেখা যাচ্ছে।',
          imageFilename: '/demo-crops/demo_potato_leaf.jpg',
          status: 'uncertain',
          possibleCondition: 'সম্ভাব্য নাবি ধসা (Late Blight) ঝুঁকি',
          confidence: 0.56,
          confidenceBand: 'low',
          reasonSummary: ['আবহাওয়ায় আর্দ্রতা বেশি থাকায় দ্রুত বিশেষজ্ঞ পরামর্শ সুপারিশ করা হয়েছে।'],
          primarySolution: 'আক্রান্ত গাছ আলাদা করুন ও পানি নিষ্কাশন নিশ্চিত করুন।',
          guidance: ['জমিতে অতিরিক্ত সেচ দেওয়া সাময়িক বন্ধ রাখুন'],
          escalationRecommended: true,
          modelVersion: 'shikhor-vision-v1',
          disclaimer: 'সিদ্ধান্ত সহায়ক এআই ফলাফল।',
          isReviewedByExpert: false,
          createdAt: new Date().toISOString(),
        },
      ]);
    }
    if (path.startsWith('/api/v1/expert/cases/') && path.endsWith('/review')) {
      return jsonResponse({
        id: 'demo-review-1',
        cropCaseId: path.split('/')[5] || 'demo-exp-case-1',
        expertId: 'demo-user-expert',
        expertName: 'কৃষি বিশেষজ্ঞ (ডেমো)',
        reviewedDiagnosis: 'যাচাইকৃত রোগ নির্ণয় সম্পন্ন',
        prescribedTreatment: 'অনুমোদিত কৃষি ব্যবস্থাপনা ও নিরাপদ পরিচর্যা নির্দেশিকা প্রেরিত হয়েছে।',
        severityLevel: 'moderate',
        expertNotes: 'পরবর্তী ৩ দিন পর্যবেক্ষণে রাখুন।',
        createdAt: new Date().toISOString(),
      });
    }
    if (path === '/api/v1/admin/metrics') {
      return jsonResponse({
        totalUsers: 12,
        farmersCount: 6,
        buyersCount: 3,
        ownersCount: 2,
        expertsCount: 1,
        activeCropListings: 3,
        totalRentalRequests: 4,
        pendingModerationReports: 0,
        totalAuditEvents: 8,
        paidRentalGmvBdt: 7500,
        paidCropOrderGmvBdt: 25000,
        platformRevenueBdt: 2100,
        paidTransactionsCount: 5,
        activeProSubscriptionsCount: 2,
        systemStatus: 'healthy',
        timestamp: new Date().toISOString(),
      });
    }
    if (path === '/api/v1/weather/forecast') {
      return jsonResponse({
        district: 'বগুড়া',
        providerName: 'Static Prototype Preview',
        forecastTimestamp: new Date().toISOString(),
        isStale: false,
        currentTempC: 24,
        humidityPct: 68,
        rainProbabilityPct: 15,
        windSpeedKmh: 9,
        conditionBn: 'হালকা রৌদ্রোজ্জ্বল',
        dailyForecast: [],
        activityWindows: [
          {
            activity: 'সেচ ও সার প্রয়োগ',
            status: 'recommended',
            reasonBn: 'আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা কম।',
          },
        ],
      });
    }

    // Fallback empty OK response for prototype routes
    return jsonResponse([]);
  };
}
