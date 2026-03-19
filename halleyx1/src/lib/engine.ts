import { prisma } from './db';

// This is the core Rule Engine logic
export async function executeWorkflowStep(instanceId: string) {
  const instance = await prisma.workflowInstance.findUnique({
    where: { id: instanceId },
    include: { workflow: true }
  });

  if (!instance) throw new Error("Instance not found");

  const definition = JSON.parse(instance.workflow.definition);
  const stateData = JSON.parse(instance.stateData);
  const nodes = definition.nodes || [];
  const edges = definition.edges || [];

  let currentStepId = instance.currentNodeId;

  // Find the current node
  const currentNode = nodes.find((n: any) => n.id === currentStepId);
  if (!currentNode) {
    // If no current node, mark as completed
    await prisma.workflowInstance.update({
      where: { id: instanceId },
      data: { status: 'COMPLETED' }
    });
    return { status: 'COMPLETED' };
  }

  // Find outgoing edges from current node
  const outgoingEdges = edges.filter((e: any) => e.source === currentStepId);

  // Evaluate rules on edges
  let nextStepId: string | null = null;
  let ruleMatched = "None (Default Path)";

  for (const edge of outgoingEdges) {
    const condition = edge.data?.condition; // e.g. "amount > 100"
    if (!condition) {
      // Default edge, use if no rules matched
      if (!nextStepId) nextStepId = edge.target;
      continue;
    }

    try {
      // Create a safe evaluation environment for the condition
      // WARNING: Using Function for dynamic evaluation in a prototype.
      // In production, use a safe sandboxed expression evaluator.
      const paramNames = Object.keys(stateData);
      const paramValues = Object.values(stateData);
      const evalFunc = new Function(...paramNames, `return ${condition};`);
      const isMatch = evalFunc(...paramValues);

      if (isMatch) {
        nextStepId = edge.target;
        ruleMatched = condition;
        break; // Pick first matching rule
      }
    } catch (e) {
      console.error(`Error evaluating rule: ${condition}`, e);
    }
  }

  // Create an Execution Log
  await prisma.executionLog.create({
    data: {
      instanceId,
      stepName: currentNode.data.label || currentNode.id,
      rulesChecked: outgoingEdges.map((e: any) => e.data?.condition || "Default").join(", "),
      decision: nextStepId ? `Moved to step ${nextStepId} (Rule: ${ruleMatched})` : "Ended workflow",
    }
  });

  // Check if it's an approval task
  if (currentNode.type === 'approval' || currentNode.data?.label?.toLowerCase().includes('approval')) {
    // We pause execution and wait for human input
    await prisma.task.create({
      data: {
        instanceId,
        assignedToRole: "MANAGER", // Mock role assignment
        status: "PENDING"
      }
    });

    await prisma.workflowInstance.update({
      where: { id: instanceId },
      data: { status: 'PAUSED' }
    });

    return { status: 'PAUSED', reason: 'Waiting for Approval' };
  }

  // If next step exists, move to it and continue recursively or return
  if (nextStepId) {
    await prisma.workflowInstance.update({
      where: { id: instanceId },
      data: { currentNodeId: nextStepId }
    });
    // For a real engine, we might loop here: while(nextStepId) executionLoop()
    // We will do a simple tail recursion loop for automated steps
    return await executeWorkflowStep(instanceId);
  } else {
    // Completed
    await prisma.workflowInstance.update({
      where: { id: instanceId },
      data: { status: 'COMPLETED' }
    });
    return { status: 'COMPLETED' };
  }
}
