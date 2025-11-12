import React, { useCallback, useEffect, useState } from 'react'
import ReactFlow, { Background, Controls, MiniMap, applyEdgeChanges, applyNodeChanges } from 'reactflow'
import 'reactflow/dist/style.css'
import { useFlowState, useFlowDispatch } from '../context/FlowContext'


export default function FlowCanvas({ onNodeDoubleClick }) {
  const state = useFlowState()
  const dispatch = useFlowDispatch()
  const [nodes, setNodes] = useState(state.nodes)
  const [edges, setEdges] = useState(state.edges)


  useEffect(() => setNodes(state.nodes), [state.nodes])
  useEffect(() => setEdges(state.edges), [state.edges])


  const onNodesChange = useCallback(changes => setNodes(ns => applyNodeChanges(changes, ns)), [])
  const onEdgesChange = useCallback(changes => setEdges(es => applyEdgeChanges(changes, es)), [])


  const onConnect = useCallback(params => {
    const newEdge = { 
      id: `e${Date.now()}`, 
      source: params.source, 
      target: params.target 
    }
    dispatch({ type: 'ADD_EDGE', edge: newEdge })
  }, [dispatch])


  const onNodeDragStop = (_, node) => dispatch({ type: 'UPDATE_NODE', node })


  // Custom node styling
  const nodeStyles = {
    default: {
      backgroundColor: '#ffffff',
      border: '1px solid #cbd5e1',
      borderRadius: '8px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      padding: '10px 16px',
      width: '150px',
      textAlign: 'center',
      fontSize: '14px',
      fontWeight: '500',
      color: '#1e293b'
    }
  }


  return (
    <div className="flex-1 h-full bg-gradient-to-br from-gray-50 to-gray-100">
      <ReactFlow
        nodes={nodes.map(node => ({
          ...node,
          style: nodeStyles.default
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        onNodeDoubleClick={(e, node) => onNodeDoubleClick(node.id)}
        fitView
      >
        <Background color="#e2e8f0" gap={20} />
        <Controls className="bg-white rounded-lg shadow-md border border-gray-200" />
        <MiniMap 
          className="bg-white rounded-lg shadow-md border border-gray-200"
          nodeColor="#3b82f6"
          maskColor="rgba(248, 250, 252, 0.7)"
        />
      </ReactFlow>
    </div>
  )
}