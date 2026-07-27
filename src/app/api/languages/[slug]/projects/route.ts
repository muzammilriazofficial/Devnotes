import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Project } from "@/models/Project";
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
    const projects = await Project.find({ language: language._id }).sort({ createdAt: -1 });
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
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
    const project = await Project.create({ ...body, language: language._id });
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
