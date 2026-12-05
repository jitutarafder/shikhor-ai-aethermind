import React, { useState } from 'react';
import { ShieldCheck, ShoppingBag, X } from 'lucide-react';
import {
  CropListingItem,
  CropOrderItem,
  QUANTITY_UNIT_LABELS,
} from '../types';
import { createCropOrderApi, verifyCropOrderPaymentApi } from '../api';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';

interface BuyCropModalProps {
  listing: CropListingItem;
  onClose: () => void;
  onSuccess: () => void;
}

export const BuyCropModal: React.FC<BuyCropModalProps> = ({
  listing,
  onClose,
  onSuccess,
}) => {
  const { token } = useAuth();
  const unitLabel = QUANTITY_UNIT_LABELS[listing.quantityUnit] || listing.quantityUnit;

  const [quantity, setQuantity] = useState<number>(Math.min(1, listing.quantity));
  const [gateway, setGateway] = useState<'bkash' | 'nagad'>('bkash');
  const [fulfillmentMode, setFulfillmentMode] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [pendingOrder, setPendingOrder] = useState<CropOrderItem | null>(null);
  const [otpOrTrx, setOtpOrTrx] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const estimatedTotal = Math.round(quantity * listing.pricePerUnit);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const idemKey = `crop-${listing.id.slice(0, 10)}-${Date.now()}`;
      const modeSummary =
        fulfillmentMode === 'pickup'
          ? `নিজে সংগ্রহ (৳০ ডেলিভারি চার্জ • ${listing.upazila}, ${listing.district})`
          : `ডেলিভারি ঠিকানা: ${deliveryAddress.trim()} (পরিবহন খরচ আলোচনা সাপেক্ষে)`;
      const combinedNote = deliveryNote.trim()
        ? `${modeSummary} — ${deliveryNote.trim()}`
        : modeSummary;

      const order = await createCropOrderApi(token, {
        cropListingId: listing.id,
        quantityOrdered: quantity,
        gateway,
        idempotencyKey: idemKey,
        deliveryNote: combinedNote.slice(0, 500),
      });
      setPendingOrder(order);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'অর্ডার তৈরি করা যায়নি।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !pendingOrder) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await verifyCropOrderPaymentApi(token, pendingOrder.id, otpOrTrx.trim());
      if (res.paymentStatus === 'failed') {
        setErrorMsg('পেমেন্ট যাচাই ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
        setPendingOrder(null);
        return;
      }
      onSuccess();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'পেমেন্ট যাচাই করা যায়নি।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-ink-900/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-canvas rounded-card border border-line-200 max-w-md w-full p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line-200 pb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-forest-700" />
            <h3 className="text-base font-bold text-forest-900">
              সরাসরি ফসল কিনুন (bKash / Nagad)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-btn hover:bg-surface"
          >
            <X className="w-5 h-5 text-ink-600" />
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-field-wash border border-line-200 text-xs space-y-1">
          <p className="font-bold text-forest-900 text-sm">{listing.cropName}</p>
          <p className="text-ink-600">
            দাম: ৳{listing.pricePerUnit} / {unitLabel} • মজুদ: {listing.quantity} {unitLabel}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs text-danger-600">
            {errorMsg}
          </div>
        )}

        {!pendingOrder ? (
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                পরিমাণ ({unitLabel}) *
              </label>
              <input
                type="number"
                required
                min={0.5}
                max={listing.quantity}
                step="0.5"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full min-h-[48px] px-3 rounded-btn border border-line-200 bg-surface text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(['bkash', 'nagad'] as const).map((gw) => (
                <button
                  key={gw}
                  type="button"
                  onClick={() => setGateway(gw)}
                  className={`min-h-[48px] rounded-btn border text-sm font-bold transition-colors ${
                    gateway === gw
                      ? 'bg-forest-700 text-canvas border-forest-700'
                      : 'bg-canvas text-ink-900 border-line-200 hover:border-forest-700'
                  }`}
                >
                  {gw === 'bkash' ? 'bKash' : 'Nagad'}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-ink-900">
                সংগ্রহ / ডেলিভারির ধরন *
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setFulfillmentMode('pickup')}
                  className={`min-h-[44px] px-3 py-2 rounded-btn border text-xs font-bold transition-colors ${
                    fulfillmentMode === 'pickup'
                      ? 'bg-forest-700 text-canvas border-forest-700'
                      : 'bg-canvas text-ink-900 border-line-200 hover:border-forest-700'
                  }`}
                >
                  নিজে সংগ্রহ (৳০ চার্জ)
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillmentMode('delivery')}
                  className={`min-h-[44px] px-3 py-2 rounded-btn border text-xs font-bold transition-colors ${
                    fulfillmentMode === 'delivery'
                      ? 'bg-forest-700 text-canvas border-forest-700'
                      : 'bg-canvas text-ink-900 border-line-200 hover:border-forest-700'
                  }`}
                >
                  ঠিকানায় ডেলিভারি
                </button>
              </div>

              {fulfillmentMode === 'pickup' ? (
                <p className="text-[11px] text-forest-800 bg-leaf-100/70 border border-leaf-500/30 rounded-xl px-3 py-2">
                  ক্রেতা নিজেই {listing.upazila}, {listing.district} এলাকা থেকে ফসল সংগ্রহ করবেন (ডেলিভারি চার্জ ৳০)।
                </p>
              ) : (
                <div className="space-y-1.5">
                  <input
                    type="text"
                    required
                    minLength={5}
                    maxLength={250}
                    placeholder="পূর্ণ ডেলিভারি ঠিকানা লিখুন (যেমন: বাজার/গ্রাম, উপজেলা, জেলা) *"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-surface text-xs"
                  />
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                    স্থানীয় পরিবহন/ডেলিভারি খরচ অর্ডার কনফার্মের পর ক্রেতা ও কৃষকের মধ্যে নির্ধারিত হবে।
                  </p>
                </div>
              )}

              <input
                type="text"
                maxLength={200}
                placeholder="অতিরিক্ত নোট (ঐচ্ছিক, যেমন: সকাল ১০টার পর)"
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-btn border border-line-200 bg-surface text-xs"
              />
            </div>

            <div className="p-3 rounded-xl bg-surface border border-line-200 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-ink-600">ফসলের মূল্য (কৃষক পাবেন ১০০%):</span>
                <strong className="text-base text-forest-900">৳{estimatedTotal.toLocaleString('bn-BD')}</strong>
              </div>
              <div className="flex items-center justify-between text-[11px] text-ink-600">
                <span>প্ল্যাটফর্ম সেবা ফি (২% B2B ভেরিফিকেশন):</span>
                <span>৳{Math.round(estimatedTotal * 0.02).toLocaleString('bn-BD')}</span>
              </div>
            </div>

            <Button type="submit" variant="primary" fullWidth isLoading={isSubmitting}>
              অর্ডার ও পেমেন্ট শুরু করুন
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyPayment} className="space-y-4">
            <div className="p-3 rounded-xl bg-leaf-100/60 border border-leaf-500/30 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-forest-900">
                <ShieldCheck className="w-4 h-4 text-forest-700" />
                <span>স্যান্ডবক্স চেকআউট ({pendingOrder.gateway.toUpperCase()})</span>
              </div>
              <p className="text-ink-600">
                মোট: ৳{pendingOrder.amountBdt} • রেফারেন্স: {pendingOrder.gatewayPaymentId}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                OTP বা ট্রানজেকশন কোড দিন * (যেমন: 1234)
              </label>
              <input
                type="text"
                required
                minLength={4}
                placeholder="1234"
                value={otpOrTrx}
                onChange={(e) => setOtpOrTrx(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-btn border border-line-200 bg-surface text-sm"
              />
            </div>

            <Button type="submit" variant="primary" fullWidth isLoading={isSubmitting}>
              পেমেন্ট নিশ্চিত করে অর্ডার সম্পন্ন করুন
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
