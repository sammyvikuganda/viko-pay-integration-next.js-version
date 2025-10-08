import { NextResponse } from "next/server";
import { requestMoney } from "viko-pay";

export async function POST(req: Request) {
  const body = await req.json();
  const { phoneNumber, amount } = body;

  try {
    const response = await requestMoney({
      apiKey: "d73603948256697ce5556c2f2b872ef2",
      accountNumber: "VT34286750141",
      phoneNumber,
      amount: Number(amount),
      reference: `ref-${Date.now()}`,
      description: "Collect money via API",
    });

    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Something went wrong" }, { status: 500 });
  }
}
