import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Library } from "@/models/Library";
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
    const libraries = await Library.find({ language: language._id }).sort({ order: 1, createdAt: 1 });
    return NextResponse.json(libraries);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch libraries" }, { status: 500 });
  }
}
