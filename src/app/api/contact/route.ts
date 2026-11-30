import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, budget, message } = body as {
      name?: string;
      email?: string;
      budget?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Log submission server-side; ready to wire to Resend / Nodemailer / webhook
    console.info("[Contact Submission]", {
      name: name.trim(),
      email: email.trim(),
      budget: budget || "Not specified",
      messageLength: message.trim().length,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
