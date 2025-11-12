import React, { useState } from 'react'
import { FlowProvider } from './context/FlowContext'
import Sidebar from './components/Sidebar'
import FlowCanvas from './components/FlowCanvas'
import EditModal from './components/EditModal'
import sample from './data/sample-metadata.json'
import './styles.css'


export default function App() {
  const [editingNodeId, setEditingNodeId] = useState(null)


  return (
    <FlowProvider initial={sample}>
      <div className="app-container">
        <Sidebar openEdit={(id) => setEditingNodeId(id)} />
        <FlowCanvas onNodeDoubleClick={(id) => setEditingNodeId(id)} />
        {editingNodeId && <EditModal nodeId={editingNodeId} onClose={() => setEditingNodeId(null)} />}
      </div>
    </FlowProvider>
  )
}