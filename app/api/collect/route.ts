import { NextResponse } from "next/server";
import { requestMoney } from "viko-pay";

export async function POST(req: Request) {
  const body = await req.json();
  const { phoneNumber, amount } = body;

  try {
    const response = await requestMoney({
      apiKey: "YOUR_API_KEY_HERE",
      accountNumber: "YOUR_ACCOUNT_NUMBER_HERE",
      phoneNumber,
      amount: Number(amount),
      reference: `ref-${Date.now()}`,
      description: "Collect money via API",
    });

    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
