import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { executeWorkflowStep } from '@/lib/engine';

export async function POST(request: Request) {
  const body = await request.json();
  const { workflowId, inputData } = body;

  const workflow = await prisma.workflow.findUnique({
    where: { id: workflowId }
  });

  if (!workflow) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const definition = JSON.parse(workflow.definition);
  const startNode = definition.nodes?.find((n: any) => n.id === '1' || n.type === 'input');

  // Create Instance
  const instance = await prisma.workflowInstance.create({
    data: {
      workflowId,
      status: 'RUNNING',
      currentNodeId: startNode?.id || null,
      stateData: JSON.stringify(inputData),
    }
  });

  // Start Engine Execution loop
  let result = null;
  try {
    // If we have a start node, start loop
    if (startNode) {
       result = await executeWorkflowStep(instance.id);
    }
  } catch (error) {
    await prisma.workflowInstance.update({
      where: { id: instance.id },
      data: { status: 'FAILED' }
    });
    return NextResponse.json({ error: 'Execution failed.' }, { status: 500 });
  }

  return NextResponse.json({ instanceId: instance.id, result });
}
