import mongoose, { Document, Model } from "mongoose";

export interface ISubscriber extends Document {
  email: string;
  confirmed: boolean;
  token?: string;
}

const SubscriberSchema = new mongoose.Schema<ISubscriber>({
  email: { type: String, required: true, unique: true },
  confirmed: { type: Boolean, default: false },
  token: { type: String },
});

const Subscriber: Model<ISubscriber> =
  mongoose.models.Subscriber || mongoose.model<ISubscriber>("Subscriber", SubscriberSchema);

export default Subscriber;
