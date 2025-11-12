import React, { createContext, useContext, useReducer } from 'react'


const FlowStateContext = createContext()
const FlowDispatchContext = createContext()


function flowReducer(state, action) {
  switch (action.type) {
    case 'SET_ALL':
      return { ...state, nodes: action.nodes, edges: action.edges }
    case 'ADD_NODE':
      return { ...state, nodes: [...state.nodes, action.node] }
    case 'UPDATE_NODE':
      return { ...state, nodes: state.nodes.map(n => n.id === action.node.id ? action.node : n) }
    case 'REMOVE_NODE':
      return { 
        ...state, 
        nodes: state.nodes.filter(n => n.id !== action.id), 
        edges: state.edges.filter(e => e.source !== action.id && e.target !== action.id) 
      }
    case 'ADD_EDGE':
      return { ...state, edges: [...state.edges, action.edge] }
    case 'UPDATE_EDGE':
      return { ...state, edges: state.edges.map(e => e.id === action.edge.id ? action.edge : e) }
    case 'REMOVE_EDGE':
      return { ...state, edges: state.edges.filter(e => e.id !== action.id) }
    default:
      return state
  }
}


export function FlowProvider({ children, initial }) {
  const [state, dispatch] = useReducer(flowReducer, {
    nodes: initial?.nodes || [],
    edges: initial?.edges || []
  })


  return (
    <FlowStateContext.Provider value={state}>
      <FlowDispatchContext.Provider value={dispatch}>
        {children}
      </FlowDispatchContext.Provider>
    </FlowStateContext.Provider>
  )
}


export function useFlowState() { return useContext(FlowStateContext) }
export function useFlowDispatch() { return useContext(FlowDispatchContext) }