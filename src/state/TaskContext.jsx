import { createContext, useContext, useReducer } from 'react'
import { taskReducer, initialTaskState } from '../state/taskReducer'


const TaskContext = createContext()


export function TaskProvider({ children }) {
const [state, dispatch] = useReducer(taskReducer, undefined, initialTaskState)
return (
<TaskContext.Provider value={{ state, dispatch }}>
{children}
</TaskContext.Provider>
)
}


export const useTasks = () => useContext(TaskContext)