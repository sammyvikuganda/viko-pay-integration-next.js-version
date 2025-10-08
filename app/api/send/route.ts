import { NextResponse } from "next/server";
import { sendMoney } from "viko-pay";

export async function POST(req: Request) {
  const body = await req.json();
  const { phoneNumber, amount } = body;

  try {
    const response = await sendMoney({
      apiKey: "d73603948256697ce5556c2f2b872ef2",
      accountNumber: "VT34286750141",
      phoneNumber,
      amount: Number(amount),
      reference: `ref-${Date.now()}`,
      description: "Send money via API",
    });

    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Something went wrong" }, { status: 500 });
  }
}
