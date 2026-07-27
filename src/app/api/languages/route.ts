import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Language } from "@/models/Language";

export async function GET() {
  try {
    await connectToDatabase();
    const languages = await Language.find().sort({ name: 1 });
    return NextResponse.json(languages);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch languages" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const language = await Language.create(body);
    return NextResponse.json(language, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create language" }, { status: 500 });
  }
}
