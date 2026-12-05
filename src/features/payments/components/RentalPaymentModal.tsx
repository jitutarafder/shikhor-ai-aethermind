import React, { useState } from 'react';
import { CreditCard, ShieldCheck, X } from 'lucide-react';
import { RentalRequestItem } from '../../rentals/types';
import { PaymentGateway, PaymentTransactionItem } from '../types';
import { initiateRentalPaymentApi, verifyRentalPaymentApi } from '../api';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';

interface RentalPaymentModalProps {
  rental: RentalRequestItem;
  onClose: () => void;
  onSuccess: () => void;
}

export const RentalPaymentModal: React.FC<RentalPaymentModalProps> = ({
  rental,
  onClose,
  onSuccess,
}) => {
  const { token } = useAuth();
  const [gateway, setGateway] = useState<PaymentGateway>('bkash');
  const [payerPhone, setPayerPhone] = useState('');
  const [initiatedTx, setInitiatedTx] = useState<PaymentTransactionItem | null>(null);
  const [otpOrTrx, setOtpOrTrx] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleInitiate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const idemKey = `pay-${rental.id.slice(0, 12)}-${Date.now()}`;
      const tx = await initiateRentalPaymentApi(token, {
        rentalRequestId: rental.id,
        gateway,
        idempotencyKey: idemKey,
        payerPhone: payerPhone.trim() || undefined,
      });
      setInitiatedTx(tx);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'পেমেন্ট শুরু করা যায়নি।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !initiatedTx) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const verified = await verifyRentalPaymentApi(token, initiatedTx.id, otpOrTrx.trim());
      if (verified.status === 'failed') {
        setErrorMsg('পেমেন্ট যাচাই ব্যর্থ হয়েছে। অনুগ্রহ করে সঠিক OTP/TrxID দিন।');
        setInitiatedTx(null);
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
            <CreditCard className="w-5 h-5 text-forest-700" />
            <h3 className="text-base font-bold text-forest-900">ভাড়ার পেমেন্ট (bKash / Nagad)</h3>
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
          <p className="font-bold text-forest-900">কৃষি যন্ত্র #{rental.equipmentId.slice(0, 8)}</p>
          <p className="text-ink-600">
            মোট প্রদেয়: <strong className="text-forest-900 text-sm">৳{rental.totalEstimatedPrice}</strong>
          </p>
          <p className="text-[11px] text-ink-600">
            প্ল্যাটফর্ম সেবা ফি (৪% অন্তর্ভুক্ত): ৳{Math.round(rental.totalEstimatedPrice * 0.04).toLocaleString('bn-BD')}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs text-danger-600">
            {errorMsg}
          </div>
        )}

        {!initiatedTx ? (
          <form onSubmit={handleInitiate} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {(['bkash', 'nagad'] as PaymentGateway[]).map((gw) => (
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

            <div>
              <label className="block text-xs font-semibold text-ink-900 mb-1.5">
                ওয়ালেট মোবাইল নম্বর (ঐচ্ছিক)
              </label>
              <input
                type="tel"
                placeholder="017XXXXXXXX"
                value={payerPhone}
                onChange={(e) => setPayerPhone(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-btn border border-line-200 bg-surface text-sm"
              />
            </div>

            <Button type="submit" variant="primary" fullWidth isLoading={isSubmitting}>
              পেমেন্ট এগিয়ে যান
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="p-3 rounded-xl bg-leaf-100/60 border border-leaf-500/30 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-forest-900">
                <ShieldCheck className="w-4 h-4 text-forest-700" />
                <span>স্যান্ডবক্স চেকআউট তৈরি হয়েছে ({initiatedTx.gateway.toUpperCase()})</span>
              </div>
              <p className="text-ink-600">রেফারেন্স: {initiatedTx.gatewayPaymentId}</p>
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
              পেমেন্ট নিশ্চিত করুন
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
