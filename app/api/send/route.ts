import { NextResponse } from "next/server";
import { sendMoney } from "viko-pay";

export async function POST(req: Request) {
  const body = await req.json();
  const { phoneNumber, amount } = body;

  try {
    const response = await sendMoney({
      apiKey: "YOUR_API_KEY_HERE",
      accountNumber: "YOUR_ACCOUNT_NUMBER_HERE",
      phoneNumber,
      amount: Number(amount),
      reference: `ref-${Date.now()}`,
      description: "Send money via API",
    });

    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
