import React, { useState } from 'react'
import { useFlowState, useFlowDispatch } from '../context/FlowContext'


export default function EditEdgeModal({ edgeId, onClose }) {
  const state = useFlowState()
  const dispatch = useFlowDispatch()
  const edge = state.edges.find(e => e.id === edgeId)
  const [label, setLabel] = useState(edge?.label || '')


  if (!edge) return null


  function save() {
    const updated = { ...edge, label }
    dispatch({ type: 'UPDATE_EDGE', edge: updated })
    onClose()
  }


  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-container" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h3 className="modal-title">Edit Edge</h3>
          </div>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Label</label>
              <input 
                className="input" 
                value={label} 
                onChange={e => setLabel(e.target.value)} 
                placeholder="Enter edge label"
              />
            </div>
            <div className="form-actions">
              <button onClick={onClose} className="btn btn-secondary">Cancel</button>
              <button onClick={save} className="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}