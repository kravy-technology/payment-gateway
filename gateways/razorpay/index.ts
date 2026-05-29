import { GeneratePaymentLinkPayloadProps, UpdatePaymentLinkProps } from "@/helpers/razorypay/payload/payment-link/types";
import { HttpClient } from "../client";
import { PaymentGateway } from "../interfaces";
import { generate_payment_link_payload } from "@/helpers/razorypay/payload/payment-link";

export class RazorpayGateway implements PaymentGateway {
  private baseUrl = process.env.RAZORPAY_BASE_URL || "https://api.razorpay.com/v1";

  private authHeader() {
    const key = process.env.RAZORPAY_KEY_ID || "";
    const secret = process.env.RAZORPAY_KEY_SECRET || "";
    const token = Buffer.from(`${key}:${secret}`).toString("base64");
    return {
      Authorization: `Basic ${token}`,
    };
  }

  async generatePaymentLink(data: GeneratePaymentLinkPayloadProps): Promise<any> {
    const payload = generate_payment_link_payload(data);
    const response = await HttpClient.post(`${this.baseUrl}/payment_links`, payload, {
      headers: this.authHeader(),
    });

    return {
      provider: "razorpay",
      ...response,
    };
  }

  async updatePaymentLink(payment_id: string, data: UpdatePaymentLinkProps): Promise<any> {
    const response = await HttpClient.patch(`${this.baseUrl}/payment_links/${payment_id}`, data, {
      headers: this.authHeader(),
    });

    return {
      provider: "razorpay",
      ...response,
    };
  }
}
