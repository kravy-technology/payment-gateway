export interface GeneratePaymentLinkPayloadProps {
  amount: number;
  acceptPartial?: boolean;
  currency?: string;
  description?: string;
  customer?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  expireBy?: number;
  firstMinPartialAmount?: number;
  referenceId?: string;
  notify?: {
    sms?: boolean;
    email?: boolean;
  };
  notes?: Record<string, string>;
  callbackUrl?: string;
  callbackMethod?: string;
}

export interface UpdatePaymentLinkProps {
  id: string;
  amount: number;
  acceptPartial?: boolean;
  currency?: string;
  description?: string;
  customer?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  expireBy?: number;
  firstMinPartialAmount?: number;
  referenceId?: string;
  notify?: {
    sms?: boolean;
    email?: boolean;
  };
  notes?: Record<string, string>;
  callbackUrl?: string;
  callbackMethod?: string;
}
