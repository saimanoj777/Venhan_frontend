import React, { useState } from 'react'
import { useFlowDispatch, useFlowState } from '../context/FlowContext'
import sample from '../data/sample-metadata.json'
import EditEdgeModal from './EditEdgeModal'


export default function Sidebar({ openEdit }) {
  const state = useFlowState()
  const dispatch = useFlowDispatch()
  const [editingEdgeId, setEditingEdgeId] = useState(null)


  function loadSample() {
    dispatch({ type: 'SET_ALL', nodes: sample.nodes, edges: sample.edges })
  }


  function addNode() {
    const id = String(Date.now())
    const node = { 
      id, 
      type: 'default', 
      label: 'New Node', 
      position: { x: 100, y: 100 }, 
      data: { description: '' } 
    }
    dispatch({ type: 'ADD_NODE', node })
  }


  function addEdge() {
    if (state.nodes.length < 2) return alert('Need at least 2 nodes to connect')
    const source = state.nodes[0].id
    const target = state.nodes[1].id
    const edge = { id: `e${Date.now()}`, source, target }
    dispatch({ type: 'ADD_EDGE', edge })
  }


  function importJson(event) {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        if (data.nodes && data.edges) {
          dispatch({ type: 'SET_ALL', nodes: data.nodes, edges: data.edges })
        } else {
          alert('Invalid JSON format. Must contain nodes and edges arrays.')
        }
      } catch (err) {
        alert('Error parsing JSON file.')
      }
    }
    reader.readAsText(file)
    event.target.value = '' // Reset input
  }


  function exportJson() {
    const out = { nodes: state.nodes, edges: state.edges }
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'diagram.json'
    a.click()
    URL.revokeObjectURL(url)
  }


  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Diagram Editor</h2>
        <p className="sidebar-subtitle">Create and manage your flow diagrams</p>
      </div>

      <div className="btn-group">
        <button onClick={loadSample} className="btn btn-primary">Load Sample</button>
        <button onClick={addNode} className="btn btn-secondary">Add Node</button>
        <button onClick={addEdge} className="btn btn-secondary">Add Edge</button>
      </div>

      <div className="btn-group">
        <input type="file" accept=".json" onChange={importJson} className="hidden" id="import-json" />
        <label htmlFor="import-json" className="btn btn-outline">Import JSON</label>
        <button onClick={exportJson} className="btn btn-outline">Export JSON</button>
      </div>

      <div className="list-section">
        <h3 className="list-title">Nodes ({state.nodes.length})</h3>
        <div className="list-container">
          {state.nodes.map(n => (
            <div key={n.id} className="list-item">
              <span className="list-item-content">{n.label}</span>
              <div className="list-item-actions">
                <button onClick={() => openEdit(n.id)} className="action-link edit">Edit</button>
                <button onClick={() => dispatch({ type: 'REMOVE_NODE', id: n.id })} className="action-link delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="list-section">
        <h3 className="list-title">Edges ({state.edges.length})</h3>
        <div className="list-container">
          {state.edges.map(e => (
            <div key={e.id} className="list-item">
              <span className="list-item-content">
                {e.source} → {e.target} {e.label ? `(${e.label})` : ''}
              </span>
              <div className="list-item-actions">
                <button onClick={() => setEditingEdgeId(e.id)} className="action-link edit">Edit</button>
                <button onClick={() => dispatch({ type: 'REMOVE_EDGE', id: e.id })} className="action-link delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingEdgeId && <EditEdgeModal edgeId={editingEdgeId} onClose={() => setEditingEdgeId(null)} />}

      <p className="tip-text">💡 Tip: Double-click a node to edit its details</p>
    </aside>
  )
}