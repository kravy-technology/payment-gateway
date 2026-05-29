import { GeneratePaymentLinkPayloadProps } from "./types";

export const generate_payment_link_payload = (requestPayload: GeneratePaymentLinkPayloadProps) => {
  return {
    amount: requestPayload.amount * 100,
    currency: requestPayload.currency || "INR",
    accept_partial: requestPayload.acceptPartial ?? false,
    first_min_partial_amount: requestPayload.acceptPartial ? (requestPayload.firstMinPartialAmount || 0) * 100 : undefined,
    expire_by: requestPayload.expireBy,
    reference_id: requestPayload.referenceId,
    description: requestPayload.description || "Payment from Kravy Billing",
    customer: {
      name: requestPayload.customer?.name,
      email: requestPayload.customer?.email,
      contact: requestPayload.customer?.contact,
    },
    notify: {
      email: requestPayload.notify?.email ?? true,
      sms: requestPayload.notify?.sms ?? true,
    },

    reminder_enable: true,
    notes: {
      ...requestPayload.notes,
    },
    callback_url: requestPayload?.callbackUrl,
    callback_method: requestPayload?.callbackMethod,
  };
};
