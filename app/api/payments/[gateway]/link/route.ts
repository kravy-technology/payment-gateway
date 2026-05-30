import { NextRequest, NextResponse } from "next/server";
import { PaymentService } from "@/services/payments";

export const POST = async (request: NextRequest, { params }: { params: { gateway: string } }) => {
  try {
    const body = await request.json();
    const { gateway } = await params;

    if (!gateway) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment Gateway not specified !",
        },
        {
          status: 400,
        },
      );
    }

    const response = await PaymentService.generatePaymentLink(gateway, body);

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 500,
      },
    );
  }
};

export const PATCH = async (request: NextRequest, { params }: { params: { gateway: string } }) => {
  try {
    const body = await request.json();
    const payment_id = request.nextUrl.searchParams.get("payment_id");
    const { gateway } = await params;
    if (!gateway || !payment_id) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment Gateway or payment id is not specified !",
        },
        {
          status: 400,
        },
      );
    }

    const response = await PaymentService.updatePaymentLink(gateway, payment_id, body);

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 500,
      },
    );
  }
};
