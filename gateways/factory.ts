import { RazorpayGateway } from "./razorpay";

const gateways = {
  razorpay: RazorpayGateway,
};

export class GatewayFactory {
  static createGateway(name: string) {
    const Gateway = gateways[name as keyof typeof gateways];

    if (!Gateway) {
      throw new Error("Unsupported gateway");
    }

    return new Gateway();
  }
}
