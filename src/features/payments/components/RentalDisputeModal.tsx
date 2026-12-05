import React, { useState } from 'react';
import { Scale, X } from 'lucide-react';
import { RentalRequestItem } from '../../rentals/types';
import { DisputeReason } from '../types';
import { createRentalDisputeApi } from '../api';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';

interface RentalDisputeModalProps {
  rental: RentalRequestItem;
  onClose: () => void;
  onSuccess: () => void;
}

const REASON_OPTIONS: { value: DisputeReason; labelBn: string }[] = [
  { value: 'equipment_fault', labelBn: 'যন্ত্রে ত্রুটি / ঠিকমতো কাজ করেনি' },
  { value: 'no_show', labelBn: 'নির্ধারিত সময়ে যন্ত্র/ভাড়াটিয়া আসেনি' },
  { value: 'overcharge', labelBn: 'অতিরিক্ত ভাড়া দাবি করা হয়েছে' },
  { value: 'damage', labelBn: 'যন্ত্রের ক্ষতি সংক্রান্ত অভিযোগ' },
  { value: 'other', labelBn: 'অন্যান্য সমস্যা' },
];

export const RentalDisputeModal: React.FC<RentalDisputeModalProps> = ({
  rental,
  onClose,
  onSuccess,
}) => {
  const { token } = useAuth();
  const [reason, setReason] = useState<DisputeReason>('equipment_fault');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      await createRentalDisputeApi(token, {
        rentalRequestId: rental.id,
        reasonCategory: reason,
        description: description.trim(),
      });
      onSuccess();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'অভিযোগ জমা দেওয়া যায়নি।');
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
            <Scale className="w-5 h-5 text-danger-600" />
            <h3 className="text-base font-bold text-forest-900">রেন্টাল ডিসপিউট / অভিযোগ</h3>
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

        {errorMsg && (
          <div className="p-3 rounded-xl bg-danger-600/10 border border-danger-600/30 text-xs text-danger-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-ink-900 mb-1.5">
              সমস্যার ধরন *
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as DisputeReason)}
              className="w-full min-h-[48px] px-3 rounded-btn border border-line-200 bg-surface text-sm"
            >
              {REASON_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.labelBn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-900 mb-1.5">
              বিস্তারিত বিবরণ * (কমপক্ষে ১০ অক্ষর)
            </label>
            <textarea
              required
              minLength={10}
              maxLength={1500}
              rows={4}
              placeholder="কী সমস্যা হয়েছে বিস্তারিত লিখুন..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-btn border border-line-200 bg-surface text-sm"
            />
          </div>

          <Button type="submit" variant="danger" fullWidth isLoading={isSubmitting}>
            ডিসপিউট জমা দিন
          </Button>
        </form>
      </div>
    </div>
  );
};
