import mongoose, { Schema, Document, Model } from "mongoose";

export interface INote extends Document {
  title: string;
  slug: string;
  content: string;
  category: string;
  language: mongoose.Types.ObjectId;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true, default: "basics" },
    language: { type: Schema.Types.ObjectId, ref: "Language", required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

NoteSchema.index({ language: 1, category: 1 });

export const Note: Model<INote> =
  mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema);
