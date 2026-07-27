import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { Language } from "@/models/Language";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectToDatabase();
    const { slug } = await params;
    const language = await Language.findOne({ slug });
    if (!language) {
      return NextResponse.json({ error: "Language not found" }, { status: 404 });
    }
    const notes = await Note.find({ language: language._id }).sort({ order: 1, createdAt: 1 });
    return NextResponse.json(notes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectToDatabase();
    const { slug } = await params;
    const language = await Language.findOne({ slug });
    if (!language) {
      return NextResponse.json({ error: "Language not found" }, { status: 404 });
    }
    const body = await request.json();
    const note = await Note.create({ ...body, language: language._id });
    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 });
  }
}
