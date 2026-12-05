export type PaymentGateway = 'bkash' | 'nagad';

export type PaymentStatus =
  | 'initiated'
  | 'pending_verification'
  | 'paid'
  | 'failed'
  | 'refund_requested'
  | 'refunded';

export type DisputeReason =
  | 'equipment_fault'
  | 'no_show'
  | 'overcharge'
  | 'damage'
  | 'other';

export type DisputeStatus =
  | 'open'
  | 'under_review'
  | 'resolved_refund'
  | 'resolved_release'
  | 'rejected';

export interface PaymentTransactionItem {
  id: string;
  rentalRequestId: string;
  payerId: string;
  payeeId: string;
  gateway: PaymentGateway;
  amountPaisa: number;
  amountBdt: number;
  platformFeeBdt?: number;
  currency: string;
  status: PaymentStatus;
  idempotencyKey: string;
  gatewayPaymentId?: string | null;
  gatewayTrxId?: string | null;
  payerMsisdnMasked?: string | null;
  providerMode: string;
  checkoutUrl?: string | null;
  createdAt: string;
}

export interface RentalDisputeItem {
  id: string;
  rentalRequestId: string;
  openedById: string;
  againstUserId: string;
  reasonCategory: DisputeReason;
  description: string;
  status: DisputeStatus;
  resolutionNote?: string | null;
  resolvedById?: string | null;
  resolvedAt?: string | null;
  createdAt: string;
}

export type SubscriptionTier = 'buyer_pro' | 'fleet_owner_pro';
export type SubscriptionStatus = 'pending_payment' | 'active' | 'cancelled' | 'expired';

export interface ProSubscriptionItem {
  id: string;
  userId: string;
  tier: SubscriptionTier;
  tierLabelBn: string;
  pricePaisa: number;
  priceBdt: number;
  currency: string;
  gateway: PaymentGateway;
  status: SubscriptionStatus;
  gatewayTrxId?: string | null;
  startsAt?: string | null;
  expiresAt?: string | null;
  createdAt: string;
}
