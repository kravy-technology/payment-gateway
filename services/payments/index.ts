import { GatewayFactory } from "@/gateways/factory";

export class PaymentService {
  static async generatePaymentLink(gateway: string, data: any) {
    const payment_gateway = GatewayFactory.createGateway(gateway);

    return payment_gateway.generatePaymentLink(data);
  }

  static async updatePaymentLink(gateway: string, payment_id: string, data: any) {
    const payment_gateway = GatewayFactory.createGateway(gateway);

    return payment_gateway.updatePaymentLink(payment_id, data);
  }
}
