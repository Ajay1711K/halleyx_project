"use client";

import React, { useState, useCallback, useMemo } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
  Panel
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  { id: '1', position: { x: 250, y: 50 }, data: { label: 'Start Workflow' }, type: 'input' },
  { id: '2', position: { x: 250, y: 150 }, data: { label: 'Review Request' } },
  { id: '3', position: { x: 100, y: 250 }, data: { label: 'Approve' }, style: { backgroundColor: '#10b981', color: 'white' } },
  { id: '4', position: { x: 400, y: 250 }, data: { label: 'Reject' }, style: { backgroundColor: '#ef4444', color: 'white' } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3', label: 'If amount < $1000' },
  { id: 'e2-4', source: '2', target: '4', label: 'Otherwise' },
];

export function WorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const onAddNode = () => {
    const newNode: Node = {
      id: (nodes.length + 1).toString(),
      data: { label: `New Step ${nodes.length + 1}` },
      position: { x: Math.random() * window.innerWidth / 2, y: Math.random() * window.innerHeight / 2 },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `Custom Workflow ${Math.floor(Math.random() * 1000)}`,
          description: "Visually mapped workflow created via Halleyx automation.",
          definition: { nodes, edges }
        })
      });
      if (res.ok) {
        alert("Workflow Saved Successfully to Database!");
      }
    } catch (error) {
      alert("Error saving workflow.");
    }
    setIsSaving(false);
  };

  return (
    <div className="w-full h-full min-h-[600px] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden glass shadow-sm">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Controls />
        <MiniMap zoomable pannable 
          nodeColor={(n) => {
            if (n.style?.backgroundColor) return n.style.backgroundColor as string;
            return '#e2e8f0';
          }} />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        
        <Panel position="top-right" className="bg-white/90 dark:bg-slate-900/90 p-4 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 backdrop-blur m-4 w-64">
          <h3 className="font-semibold mb-3">Workflow Tools</h3>
          <div className="flex flex-col gap-2">
            <button 
              onClick={onAddNode}
              className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
            >
              + Add Action Node
            </button>
            <hr className="my-2 border-slate-200 dark:border-slate-800" />
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="px-4 py-2.5 bg-emerald-500 text-white text-sm font-semibold rounded-lg hover:bg-emerald-600 transition-colors shadow-md shadow-emerald-500/20"
            >
              {isSaving ? 'Saving...' : 'Save Workflow to DB'}
            </button>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}
