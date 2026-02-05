import connectDB from "@/lib/db";
import Subscriber from "@/models/Subscriber";

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) return new Response("Token missing ❌", { status: 400 });

  const subscriber = await Subscriber.findOne({ token });

  if (!subscriber) return new Response("Invalid or expired token ❌", { status: 400 });

  subscriber.confirmed = true;
  subscriber.token = undefined; // ✅ TS-compatible
  await subscriber.save();

  return new Response("Subscription confirmed 🎉");
}
