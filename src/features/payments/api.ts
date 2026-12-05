import {
  DisputeReason,
  DisputeStatus,
  PaymentGateway,
  PaymentTransactionItem,
  ProSubscriptionItem,
  RentalDisputeItem,
  SubscriptionTier,
} from './types';
import { getErrorMessage } from '../../lib/errors';

async function parseJson<T>(res: Response, fallbackMsg: string): Promise<T> {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(getErrorMessage(data, fallbackMsg));
  }
  return data as T;
}

export async function initiateRentalPaymentApi(
  token: string,
  params: {
    rentalRequestId: string;
    gateway: PaymentGateway;
    idempotencyKey: string;
    payerPhone?: string;
  }
): Promise<PaymentTransactionItem> {
  const res = await fetch('/api/v1/payments/initiate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      rental_request_id: params.rentalRequestId,
      gateway: params.gateway,
      idempotency_key: params.idempotencyKey,
      payer_phone: params.payerPhone || undefined,
    }),
  });
  return parseJson<PaymentTransactionItem>(res, 'পেমেন্ট শুরু করা যায়নি।');
}

export async function verifyRentalPaymentApi(
  token: string,
  paymentId: string,
  otpOrTrxRef: string
): Promise<PaymentTransactionItem> {
  const res = await fetch(`/api/v1/payments/${paymentId}/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ otp_or_trx_ref: otpOrTrxRef }),
  });
  return parseJson<PaymentTransactionItem>(res, 'পেমেন্ট যাচাই করা যায়নি।');
}

export async function getMyPaymentsApi(token: string): Promise<PaymentTransactionItem[]> {
  const res = await fetch('/api/v1/payments/my', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<PaymentTransactionItem[]>(res, 'পেমেন্ট তালিকা লোড করা যায়নি।');
}

export async function createRentalDisputeApi(
  token: string,
  params: {
    rentalRequestId: string;
    reasonCategory: DisputeReason;
    description: string;
  }
): Promise<RentalDisputeItem> {
  const res = await fetch('/api/v1/disputes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      rental_request_id: params.rentalRequestId,
      reason_category: params.reasonCategory,
      description: params.description,
    }),
  });
  return parseJson<RentalDisputeItem>(res, 'ডিসপিউট জমা দেওয়া যায়নি।');
}

export async function getMyDisputesApi(token: string): Promise<RentalDisputeItem[]> {
  const res = await fetch('/api/v1/disputes/my', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<RentalDisputeItem[]>(res, 'ডিসপিউট তালিকা লোড করা যায়নি।');
}

export async function getAdminDisputesApi(token: string): Promise<RentalDisputeItem[]> {
  const res = await fetch('/api/v1/admin/disputes', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<RentalDisputeItem[]>(res, 'সব ডিসপিউট লোড করা যায়নি।');
}

export async function resolveAdminDisputeApi(
  token: string,
  disputeId: string,
  status: DisputeStatus,
  resolutionNote: string
): Promise<RentalDisputeItem> {
  const res = await fetch(`/api/v1/admin/disputes/${disputeId}/resolve`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      status,
      resolution_note: resolutionNote,
    }),
  });
  return parseJson<RentalDisputeItem>(res, 'ডিসপিউট সমাধান করা যায়নি।');
}

export async function getMySubscriptionApi(
  token: string
): Promise<ProSubscriptionItem | null> {
  const res = await fetch('/api/v1/payments/subscriptions/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson<ProSubscriptionItem | null>(res, 'সাবস্ক্রিপশন তথ্য লোড করা যায়নি।');
}

export async function createSubscriptionApi(
  token: string,
  tier: SubscriptionTier,
  gateway: PaymentGateway,
  idempotencyKey: string
): Promise<ProSubscriptionItem> {
  const res = await fetch('/api/v1/payments/subscriptions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      tier,
      gateway,
      idempotency_key: idempotencyKey,
    }),
  });
  return parseJson<ProSubscriptionItem>(res, 'সাবস্ক্রিপশন শুরু করা যায়নি।');
}

export async function verifySubscriptionApi(
  token: string,
  subscriptionId: string,
  otpOrTrxRef: string
): Promise<ProSubscriptionItem> {
  const res = await fetch(`/api/v1/payments/subscriptions/${subscriptionId}/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ otp_or_trx_ref: otpOrTrxRef }),
  });
  return parseJson<ProSubscriptionItem>(res, 'সাবস্ক্রিপশন পেমেন্ট যাচাই করা যায়নি।');
}
