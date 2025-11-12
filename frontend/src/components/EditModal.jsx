import React, { useState } from 'react'
import { useFlowState, useFlowDispatch } from '../context/FlowContext'


export default function EditModal({ nodeId, onClose }) {
  const state = useFlowState()
  const dispatch = useFlowDispatch()
  const node = state.nodes.find(n => n.id === nodeId)
  const [label, setLabel] = useState(node?.label || '')
  const [description, setDescription] = useState(node?.data?.description || '')


  if (!node) return null


  function save() {
    const updated = { ...node, label, data: { ...node.data, description } }
    dispatch({ type: 'UPDATE_NODE', node: updated })
    onClose()
  }


  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-container" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h3 className="modal-title">Edit Node</h3>
          </div>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Label</label>
              <input 
                className="input" 
                value={label} 
                onChange={e => setLabel(e.target.value)} 
                placeholder="Enter node label"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                className="textarea" 
                rows={3} 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                placeholder="Enter node description"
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