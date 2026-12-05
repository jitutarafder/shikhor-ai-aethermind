import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Info,
  Loader2,
  Map as MapIcon,
  MapPin,
  Navigation,
  Sprout,
  WifiOff,
  X,
} from 'lucide-react';
import { getDistrictsApi, getSeasonalAdvisoryApi } from '../api';
import { AgriSeason, DistrictMeta, SeasonalAdvisoryResponse } from '../types';
import { useAuth } from '../../auth/AuthContext';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';

const SEASON_TABS: { value: AgriSeason; labelBn: string }[] = [
  { value: 'aus', labelBn: 'আউশ' },
  { value: 'aman', labelBn: 'আমন' },
  { value: 'boro', labelBn: 'বোরো' },
  { value: 'rabi', labelBn: 'রবি' },
];

export const SeasonalAdvisoryCard: React.FC = () => {
  const { token } = useAuth();
  const [districts, setDistricts] = useState<DistrictMeta[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState<AgriSeason | ''>('');
  const [advisory, setAdvisory] = useState<SeasonalAdvisoryResponse | null>(null);
  const [fromOfflineCache, setFromOfflineCache] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showMapModal, setShowMapModal] = useState(false);

  const detectGpsLocation = (showDeniedMsg = false) => {
    if (!navigator.geolocation) {
      if (showDeniedMsg) {
        setErrorMsg('আপনার ব্রাউজারে জিপিএস সমর্থিত নয়। অনুগ্রহ করে ম্যানুয়ালভাবে জেলা নির্বাচন করুন।');
      }
      return;
    }
    setIsDetectingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsDetectingGps(false);
        setSelectedDistrict(''); // clear manual override so GPS resolves nearest district
        setGpsCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      },
      () => {
        setIsDetectingGps(false);
        if (showDeniedMsg) {
          setErrorMsg('জিপিএস অনুমতি পাওয়া যায়নি। ম্যানুয়াল ড্রপডাউন থেকে আপনার জেলা নির্বাচন করুন।');
        }
      },
      { timeout: 8000, enableHighAccuracy: false }
    );
  };

  useEffect(() => {
    getDistrictsApi()
      .then(setDistricts)
      .catch(() => {
        // Fallback silently if offline
      });
    detectGpsLocation(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setErrorMsg(null);
    getSeasonalAdvisoryApi({
      district: selectedDistrict || undefined,
      season: selectedSeason || undefined,
      lat: !selectedDistrict && gpsCoords ? gpsCoords.lat : undefined,
      lon: !selectedDistrict && gpsCoords ? gpsCoords.lon : undefined,
      token,
    })
      .then((res) => {
        if (cancelled) return;
        setAdvisory(res.data);
        setFromOfflineCache(res.fromOfflineCache);
        if (!selectedDistrict && res.data.districtBn) {
          setSelectedDistrict(res.data.districtBn);
        }
        if (!selectedSeason && res.data.season) {
          setSelectedSeason(res.data.season);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setErrorMsg(err instanceof Error ? err.message : 'মৌসুমি পরামর্শ লোড করা যায়নি।');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDistrict, selectedSeason, gpsCoords, token]);

  return (
    <Card variant="outlined" className="p-5 sm:p-6 space-y-5 bg-canvas border-line-200 shadow-soft">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-line-200">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-btn bg-leaf-100 text-forest-700 flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-forest-900">
                মৌসুম ও জেলাভিত্তিক কৃষি পরামর্শ
              </h2>
              {fromOfflineCache && (
                <Badge variant="offline">
                  <WifiOff className="w-3 h-3 mr-1 inline" />
                  অফলাইন সংরক্ষিত তথ্য
                </Badge>
              )}
            </div>
            <p className="text-xs text-ink-600 mt-0.5">
              বাংলাদেশের ৬৪ জেলা ও ৪টি প্রধান মৌসুম (আউশ, আমন, বোরো, রবি) অনুযায়ী মাটি ও ফসল পরিচর্যা গাইড
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-wrap">
          {/* Optional GPS Detect Button */}
          <button
            type="button"
            onClick={() => detectGpsLocation(true)}
            disabled={isDetectingGps}
            className="min-h-[44px] px-3 rounded-btn border border-line-200 bg-canvas hover:border-forest-700 text-xs font-semibold text-forest-900 flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            {isDetectingGps ? (
              <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
            ) : (
              <Navigation className="w-4 h-4 text-forest-700" />
            )}
            <span>আমার এলাকা (GPS)</span>
          </button>

          {/* 64 District Manual Selector */}
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
            <select
              aria-label="জেলা নির্বাচন করুন"
              value={selectedDistrict}
              onChange={(e) => {
                setGpsCoords(null);
                setSelectedDistrict(e.target.value);
              }}
              className="min-h-[44px] px-3 rounded-btn border border-line-200 bg-surface text-sm font-medium text-ink-900 focus:outline-none focus:ring-2 focus:ring-leaf-500"
            >
              {districts.length === 0 ? (
                <option value={selectedDistrict || 'ঢাকা'}>
                  {selectedDistrict || 'ঢাকা'}
                </option>
              ) : (
                districts.map((d) => (
                  <option key={d.nameEn} value={d.nameBn}>
                    {d.nameBn} ({d.zoneBn})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* 4 Season Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {SEASON_TABS.map((tab) => {
              const active = selectedSeason === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setSelectedSeason(tab.value)}
                  className={`min-h-[44px] px-3.5 rounded-btn text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-forest-700 text-canvas border-forest-700'
                      : 'bg-canvas text-ink-900 border-line-200 hover:border-forest-700'
                  }`}
                >
                  {tab.labelBn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isLoading && !advisory ? (
        <div className="py-8 flex items-center justify-center gap-2 text-xs text-ink-600">
          <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
          <span>এলাকাভিত্তিক পরামর্শ লোড হচ্ছে...</span>
        </div>
      ) : errorMsg ? (
        <div className="p-4 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs text-danger-600">
          {errorMsg}
        </div>
      ) : advisory ? (
        <div className="space-y-5">
          {/* Region & Soil Summary */}
          <div className="p-4 rounded-xl bg-field-wash border border-line-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-ink-600 block">
                অঞ্চল ও জেলা{' '}
                {advisory.locationSource === 'gps'
                  ? '(GPS অবস্থান)'
                  : advisory.locationSource === 'profile'
                  ? '(প্রোফাইল)'
                  : advisory.locationSource === 'manual'
                  ? '(ম্যানুয়াল)'
                  : ''}
              </span>
              <strong className="text-forest-900 text-sm">
                {advisory.districtBn} — {advisory.zoneBn}
              </strong>
            </div>
            <div>
              <span className="text-ink-600 block">মাটির ধরন</span>
              <strong className="text-ink-900">{advisory.soilTypeBn}</strong>
            </div>
            <div>
              <span className="text-ink-600 flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5 text-forest-700" />
                মৌসুম সময়কাল
              </span>
              <strong className="text-forest-900">
                {advisory.seasonBn} ({advisory.seasonMonthsBn})
              </strong>
            </div>
          </div>

          <p className="text-xs text-ink-600 leading-relaxed">{advisory.climateNoteBn}</p>

          {/* BARC Crop Suitability Banner & Map Button */}
          {advisory.suitabilityLabelBn && (
            <div className="p-3.5 rounded-xl bg-leaf-100/50 border border-leaf-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Badge
                  variant={
                    advisory.suitabilityLevel === 'very_suitable' ||
                    advisory.suitabilityLevel === 'suitable'
                      ? 'success'
                      : 'warning'
                  }
                >
                  {advisory.suitabilityLevel === 'very_suitable'
                    ? 'অত্যন্ত উপযোগী'
                    : advisory.suitabilityLevel === 'suitable'
                    ? 'উপযোগী'
                    : advisory.suitabilityLevel === 'moderately_suitable'
                    ? 'মাঝারি উপযোগী'
                    : 'সীমিত/স্বল্প উপযোগী'}
                </Badge>
                <span className="text-xs font-medium text-forest-900">
                  {advisory.suitabilityLabelBn}
                </span>
              </div>
              {advisory.suitabilityMapUrl && (
                <button
                  type="button"
                  onClick={() => setShowMapModal(true)}
                  className="min-h-[44px] px-3.5 rounded-btn border border-forest-700/30 bg-canvas text-xs font-semibold text-forest-900 hover:bg-leaf-100 flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <MapIcon className="w-4 h-4 text-forest-700" />
                  <span>BARC মানচিত্র দেখুন</span>
                </button>
              )}
            </div>
          )}

          {/* Recommended Crops */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-forest-900">উপযোগী ফসল ও অনুমোদিত জাত</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {advisory.recommendedCrops.map((crop, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface border border-line-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-forest-900">{crop.cropBn}</span>
                    <Badge variant="info">{crop.sowingWindowBn}</Badge>
                  </div>
                  <p className="text-xs font-medium text-forest-700">
                    জাত: {crop.varietiesBn}
                  </p>
                  <p className="text-xs text-ink-600">{crop.noteBn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Care Checklist & Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-leaf-100/40 border border-leaf-500/25 space-y-2">
              <h4 className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest-700" />
                <span>মৌসুমি পরিচর্যা করণীয়</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-ink-900">
                {advisory.careChecklistBn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-forest-700 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-soil-100/70 border border-paddy-400/40 space-y-2">
              <h4 className="text-xs font-bold text-soil-700 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-paddy-400" />
                <span>এই মৌসুমের সম্ভাব্য ঝুঁকি</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-ink-900">
                {advisory.seasonalRisksBn.map((risk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-soil-700 font-bold">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Source & Disclaimer (AGENTS.md Rule 19) */}
          <div className="p-3 rounded-xl bg-surface border border-line-200 text-[11px] text-ink-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-medium text-ink-900">{advisory.reviewedSource}</p>
              <p>{advisory.disclaimer}</p>
            </div>
          </div>
        </div>
      ) : null}

      {/* BARC Suitability Map Modal */}
      {showMapModal && advisory?.suitabilityMapUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BARC ফসল উপযোগিতা মানচিত্র"
          className="fixed inset-0 z-50 bg-ink-900/70 flex items-center justify-center p-4"
          onClick={() => setShowMapModal(false)}
        >
          <div
            className="bg-canvas rounded-card border border-line-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-line-200">
              <div>
                <h3 className="text-base font-bold text-forest-900">
                  {advisory.seasonBn} — BARC ফসল উপযোগিতা মানচিত্র
                </h3>
                <p className="text-xs text-ink-600">
                  উৎস: বাংলাদেশ কৃষি গবেষণা কাউন্সিল (BARC)
                </p>
              </div>
              <button
                type="button"
                aria-label="বন্ধ করুন"
                onClick={() => setShowMapModal(false)}
                className="min-h-[44px] min-w-[44px] rounded-btn flex items-center justify-center text-ink-600 hover:bg-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={advisory.suitabilityMapUrl}
              alt={`${advisory.seasonBn} BARC Crop Suitability Map`}
              className="w-full h-auto rounded-xl border border-line-200"
            />
          </div>
        </div>
      )}
    </Card>
  );
};
