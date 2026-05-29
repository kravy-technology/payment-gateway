import { GeneratePaymentLinkPayloadProps, UpdatePaymentLinkProps } from "@/helpers/razorypay/payload/payment-link/types";

export interface PaymentGateway {
  generatePaymentLink(data: GeneratePaymentLinkPayloadProps): Promise<any>;
  updatePaymentLink(payment_id: string, data: UpdatePaymentLinkProps): Promise<any>;
}
