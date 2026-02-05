import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Subscriber from "@/models/Subscriber";
import { sendConfirmationEmail } from "@/lib/mailer";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: Request) {
  await connectDB();

  const { email } = await req.json();

  if (!email) return NextResponse.json({ message: "Email required" }, { status: 400 });

  const existing = await Subscriber.findOne({ email });
  if (existing) return NextResponse.json({ message: "Already subscribed" });

  const token = uuidv4();

  await Subscriber.create({ email, token, confirmed: false });
  await sendConfirmationEmail(email, token);

  return NextResponse.json({ message: "Confirmation email sent ✅" });
}
