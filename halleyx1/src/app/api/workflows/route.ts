import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const workflows = await prisma.workflow.findMany();
  return NextResponse.json(workflows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const workflow = await prisma.workflow.create({
    data: {
      name: body.name,
      description: body.description,
      definition: JSON.stringify(body.definition)
    }
  });
  return NextResponse.json(workflow);
}
