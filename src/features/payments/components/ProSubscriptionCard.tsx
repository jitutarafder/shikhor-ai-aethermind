import React, { useEffect, useState } from 'react';
import { BellRing, CheckCircle2, Crown, Receipt, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import {
  createSubscriptionApi,
  getMySubscriptionApi,
  verifySubscriptionApi,
} from '../api';
import { PaymentGateway, ProSubscriptionItem, SubscriptionTier } from '../types';

export const ProSubscriptionCard: React.FC = () => {
  const { user, token: ctxToken } = useAuth();
  const token = ctxToken || sessionStorage.getItem('shikhor_access_token');

  const [subscription, setSubscription] = useState<ProSubscriptionItem | null>(null);
  const [gateway, setGateway] = useState<PaymentGateway>('bkash');
  const [otpRef, setOtpRef] = useState('123456');
  const [pendingSub, setPendingSub] = useState<ProSubscriptionItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isBuyerOrOwner = user?.role === 'buyer' || user?.role === 'owner';

  useEffect(() => {
    if (!token || !isBuyerOrOwner) return;
    getMySubscriptionApi(token)
      .then((res) => {
        if (!res || Array.isArray(res)) {
          setSubscription(null);
          return;
        }
        setSubscription(res);
        if (res.status === 'pending_payment') {
          setPendingSub(res);
        }
      })
      .catch(() => {
        // Silent fail when offline
      });
  }, [token, isBuyerOrOwner]);

  if (!isBuyerOrOwner || !token) return null;

  const targetTier: SubscriptionTier =
    user.role === 'owner' ? 'fleet_owner_pro' : 'buyer_pro';
  const monthlyPriceLabel = user.role === 'owner' ? '৳১,০০০/মাস' : '৳৩০০/মাস';
  const planTitle =
    user.role === 'owner'
      ? 'ভেরিফায়েড ফ্লিট-মালিক প্রো'
      : 'ভেরিফায়েড প্রো ক্রেতা';

  const handleStart = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const idemKey = `sub-${targetTier}-${Date.now()}`;
      const created = await createSubscriptionApi(token, targetTier, gateway, idemKey);
      setPendingSub(created);
      setSubscription(created);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'সাবস্ক্রিপশন শুরু করা যায়নি।');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingSub) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const verified = await verifySubscriptionApi(token, pendingSub.id, otpRef);
      setSubscription(verified);
      setPendingSub(null);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'পেমেন্ট যাচাই ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  const isActive = subscription?.status === 'active';

  return (
    <div className="bg-canvas border border-line-200 rounded-card p-5 sm:p-6 shadow-soft space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sun-300/30 text-forest-900 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5 text-forest-800" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-forest-900">{planTitle}</h3>
              <Badge variant={isActive ? 'success' : 'info'}>
                {isActive ? 'সক্রিয় প্রো সদস্য' : monthlyPriceLabel}
              </Badge>
            </div>
            <p className="text-xs text-ink-600 mt-0.5">
              {user.role === 'owner'
                ? 'বড় যন্ত্রপাতি মালিকদের জন্য ভেরিফায়েড ফ্লিট ব্যাজ, অগ্রাধিকার বুকিং ও রসিদ ম্যানেজমেন্ট'
                : 'নিয়মিত ক্রেতাদের জন্য ইনস্ট্যান্ট সেভড সার্চ অ্যালার্ট, ভেরিফায়েড ব্যাজ ও অর্ডার/রসিদ ম্যানেজমেন্ট'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-surface border border-line-200 flex items-center gap-2">
          <BellRing className="w-4 h-4 text-forest-700 shrink-0" />
          <span>ইনস্ট্যান্ট সেভড সার্চ ও বুকিং অ্যালার্ট</span>
        </div>
        <div className="p-3 rounded-xl bg-surface border border-line-200 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0" />
          <span>ভেরিফায়েড প্রো ব্যাজ (বিশ্বস্ততা)</span>
        </div>
        <div className="p-3 rounded-xl bg-surface border border-line-200 flex items-center gap-2">
          <Receipt className="w-4 h-4 text-forest-700 shrink-0" />
          <span>ডিজিটাল অর্ডার ও বাংলা রসিদ ম্যানেজমেন্ট</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs text-danger-600">
          {errorMsg}
        </div>
      )}

      {isActive && subscription ? (
        <div className="p-3.5 rounded-xl bg-leaf-100/70 border border-leaf-500/30 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-forest-900 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-forest-700" />
            <span>
              আপনার ভেরিফায়েড প্রো সাবস্ক্রিপশন সক্রিয় রয়েছে (TrxID:{' '}
              {subscription.gatewayTrxId || 'স্যান্ডবক্স'})
            </span>
          </div>
          {subscription.expiresAt && (
            <span className="text-ink-600">
              মেয়াদ: {new Date(subscription.expiresAt).toLocaleDateString('bn-BD')}
            </span>
          )}
        </div>
      ) : pendingSub ? (
        <form onSubmit={handleVerify} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-ink-900 mb-1">
              স্যান্ডবক্স OTP / রেফারেন্স ({(pendingSub.gateway || 'bkash').toUpperCase()})
            </label>
            <input
              type="text"
              required
              minLength={4}
              value={otpRef}
              onChange={(e) => setOtpRef(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-surface text-sm"
            />
          </div>
          <Button type="submit" variant="primary" size="md" isLoading={loading}>
            যাচাই করে প্রো চালু করুন
          </Button>
        </form>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            {(['bkash', 'nagad'] as PaymentGateway[]).map((gw) => (
              <button
                key={gw}
                type="button"
                onClick={() => setGateway(gw)}
                className={`min-h-[44px] px-4 rounded-btn border text-xs font-bold transition-colors ${
                  gateway === gw
                    ? 'bg-forest-700 text-canvas border-forest-700'
                    : 'bg-canvas text-ink-900 border-line-200 hover:border-forest-700'
                }`}
              >
                {gw === 'bkash' ? 'bKash' : 'Nagad'}
              </button>
            ))}
          </div>
          <Button type="button" variant="primary" size="md" isLoading={loading} onClick={handleStart}>
            প্রো সাবস্ক্রিপশন নিন ({monthlyPriceLabel})
          </Button>
        </div>
      )}
    </div>
  );
};
