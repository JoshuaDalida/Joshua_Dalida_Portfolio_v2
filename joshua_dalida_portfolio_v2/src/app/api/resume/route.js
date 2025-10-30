// app/api/resume/route.ts
import prisma from "../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {

    const education = await prisma.Education.findMany();
    const hobbies = await prisma.Hobbies.findMany();
    const jobs = await prisma.Jobs.findMany();
    const projects = await prisma.Projects.findMany();
    const skills = await prisma.Skills.findMany();
    const stack = await prisma.Stack.findMany();

    return NextResponse.json({education,hobbies,jobs,projects,skills,stack}, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch resume data:", error);
    return NextResponse.json(
      { error: "Failed to fetch resume data" },
      { status: 500 }
    );
  }
}
