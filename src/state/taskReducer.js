const STORAGE_KEY = 'tm_tasks'


export function initialTaskState() {
const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
return { tasks: stored, loading: false, error: null }
}


export function taskReducer(state, action) {
switch (action.type) {
case 'SET_LOADING':
return { ...state, loading: action.payload }
case 'SET_ERROR':
return { ...state, error: action.payload }
case 'SET_TASKS':
return { ...state, tasks: action.payload }
case 'ADD_TASK':
return { ...state, tasks: [action.payload, ...state.tasks] }
case 'UPDATE_TASK':
return {
...state,
tasks: state.tasks.map(t => (t.id === action.payload.id ? { ...t, ...action.payload } : t)),
}
case 'TOGGLE_TASK':
return {
...state,
tasks: state.tasks.map(t => (t.id === action.payload ? { ...t, completed: !t.completed } : t)),
}
case 'DELETE_TASK':
return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }
default:
return state
}
}


export const taskStorage = {
key: STORAGE_KEY,
save(tasks) {
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
},
}