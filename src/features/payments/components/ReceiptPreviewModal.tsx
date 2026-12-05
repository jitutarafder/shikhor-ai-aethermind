import React from 'react';
import { Printer, Receipt, X } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export interface ReceiptData {
  receiptType: 'rental' | 'crop_order';
  receiptId: string;
  dateIso: string;
  itemTitle: string;
  quantityLabel: string;
  amountBdt: number;
  platformFeeBdt?: number;
  gateway?: string | null;
  trxId?: string | null;
  statusLabel: string;
  note?: string | null;
}

interface ReceiptPreviewModalProps {
  receipt: ReceiptData;
  onClose: () => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const ReceiptPreviewModal: React.FC<ReceiptPreviewModalProps> = ({
  receipt,
  onClose,
}) => {
  const formattedDate = new Date(receipt.dateIso).toLocaleDateString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrintPdf = () => {
    const win = window.open('', '_blank', 'width=720,height=900');
    if (!win) {
      window.print();
      return;
    }

    const typeTitle =
      receipt.receiptType === 'rental'
        ? 'কৃষি যন্ত্রপাতি ভাড়ার রসিদ'
        : 'ফসল ক্রয়-বিক্রয় অর্ডার রসিদ';

    const html = `<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8" />
  <title>শিখড় এআই — ${escapeHtml(typeTitle)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Noto Sans Bengali', sans-serif; color: #17211B; margin: 32px; background: #fff; }
    .box { max-width: 600px; margin: 0 auto; border: 2px solid #DDE6DF; border-radius: 16px; padding: 28px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #153D2C; padding-bottom: 16px; margin-bottom: 20px; }
    .brand { font-size: 22px; font-weight: 700; color: #153D2C; }
    .sub { font-size: 13px; color: #5D685F; margin-top: 4px; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #E7F5EC; color: #153D2C; font-size: 12px; font-weight: 700; }
    table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px; }
    td { padding: 10px 6px; border-bottom: 1px solid #DDE6DF; }
    td.label { color: #5D685F; width: 42%; }
    td.val { font-weight: 600; text-align: right; }
    .total-row td { font-size: 18px; font-weight: 700; color: #153D2C; border-top: 2px solid #153D2C; border-bottom: none; padding-top: 14px; }
    .footer { margin-top: 24px; font-size: 11px; color: #5D685F; border-top: 1px dashed #DDE6DF; padding-top: 12px; line-height: 1.6; }
    @media print { body { margin: 0; } .box { border: 1px solid #ccc; } }
  </style>
</head>
<body>
  <div class="box">
    <div class="header">
      <div>
        <div class="brand">শিখড় এআই (Shikhor AI)</div>
        <div class="sub">${escapeHtml(typeTitle)}</div>
      </div>
      <div class="badge">${escapeHtml(receipt.statusLabel)}</div>
    </div>
    <table>
      <tr><td class="label">রসিদ / রেফারেন্স নং</td><td class="val">${escapeHtml(receipt.receiptId.slice(0, 12).toUpperCase())}</td></tr>
      <tr><td class="label">তারিখ</td><td class="val">${escapeHtml(formattedDate)}</td></tr>
      <tr><td class="label">বিবরণ</td><td class="val">${escapeHtml(receipt.itemTitle)}</td></tr>
      <tr><td class="label">পরিমাণ / মেয়াদ</td><td class="val">${escapeHtml(receipt.quantityLabel)}</td></tr>
      ${receipt.gateway ? `<tr><td class="label">পেমেন্ট মাধ্যম</td><td class="val">${escapeHtml(receipt.gateway.toUpperCase())}</td></tr>` : ''}
      ${receipt.trxId ? `<tr><td class="label">ট্রানজেকশন আইডি (TrxID)</td><td class="val">${escapeHtml(receipt.trxId)}</td></tr>` : ''}
      ${receipt.platformFeeBdt !== undefined ? `<tr><td class="label">প্ল্যাটফর্ম সেবা ফি</td><td class="val">৳${escapeHtml(receipt.platformFeeBdt.toLocaleString('bn-BD'))}</td></tr>` : ''}
      ${receipt.note ? `<tr><td class="label">নোট</td><td class="val">${escapeHtml(receipt.note)}</td></tr>` : ''}
      <tr class="total-row"><td class="label">মোট পরিমাণ</td><td class="val">৳${escapeHtml(receipt.amountBdt.toLocaleString('bn-BD'))}</td></tr>
    </table>
    <div class="footer">
      এটি শিখড় এআই প্ল্যাটফর্ম থেকে স্বয়ংক্রিয়ভাবে তৈরি একটি ডিজিটাল রসিদ। লেনদেন সংক্রান্ত যেকোনো সহায়তার জন্য প্ল্যাটফর্মের সাপোর্ট বা ডিসপিউট অপশন ব্যবহার করুন।
    </div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="বাংলা পেমেন্ট রসিদ"
      className="fixed inset-0 z-50 bg-ink-900/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-canvas rounded-card border border-line-200 max-w-md w-full p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line-200 pb-3">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-forest-700" />
            <h3 className="text-base font-bold text-forest-900">
              {receipt.receiptType === 'rental' ? 'ভাড়ার ডিজিটাল রসিদ' : 'ফসল অর্ডার রসিদ'}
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

        <div className="p-4 rounded-xl bg-surface border border-line-200 space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="text-ink-600">রসিদ নং:</span>
            <strong className="text-ink-900">{receipt.receiptId.slice(0, 12).toUpperCase()}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-600">তারিখ:</span>
            <strong className="text-ink-900">{formattedDate}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-600">বিবরণ:</span>
            <strong className="text-forest-900">{receipt.itemTitle}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-600">পরিমাণ:</span>
            <strong className="text-ink-900">{receipt.quantityLabel}</strong>
          </div>
          {receipt.gateway && (
            <div className="flex justify-between">
              <span className="text-ink-600">মাধ্যম:</span>
              <strong className="text-ink-900">{receipt.gateway.toUpperCase()}</strong>
            </div>
          )}
          {receipt.trxId && (
            <div className="flex justify-between">
              <span className="text-ink-600">TrxID:</span>
              <strong className="text-forest-700">{receipt.trxId}</strong>
            </div>
          )}
          {receipt.platformFeeBdt !== undefined && (
            <div className="flex justify-between">
              <span className="text-ink-600">প্ল্যাটফর্ম সেবা ফি:</span>
              <strong className="text-ink-900">
                ৳{receipt.platformFeeBdt.toLocaleString('bn-BD')}
              </strong>
            </div>
          )}
          {receipt.note && (
            <div className="pt-1.5 border-t border-line-200/70 text-[11px] text-ink-600">
              <strong className="text-ink-900">ডেলিভারি / নোট:</strong> {receipt.note}
            </div>
          )}
          <div className="flex justify-between pt-2 border-t border-line-200 text-sm">
            <span className="font-bold text-ink-900">মোট টাকা:</span>
            <strong className="text-forest-900">
              ৳{receipt.amountBdt.toLocaleString('bn-BD')}
            </strong>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="md" onClick={onClose} className="flex-1">
            বন্ধ করুন
          </Button>
          <Button variant="primary" size="md" onClick={handlePrintPdf} className="flex-1">
            <Printer className="w-4 h-4 mr-1.5" />
            <span>প্রিন্ট / PDF</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
