import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, Link, useSearchParams } from 'react-router-dom'
import { useTasks } from '../state/TaskContext'
import { taskStorage } from '../state/taskReducer'
import axios from 'axios'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Spinner from 'react-bootstrap/Spinner'
import ListGroup from 'react-bootstrap/ListGroup'

export default function Tasks() {
  const { state, dispatch } = useTasks()
  const [showAdd, setShowAdd] = useState(false)
  const [title, setTitle] = useState('')
  const [search, setSearch] = useState('')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()

  // Lifecycle: mount
  useEffect(() => {
    console.log('TaskList mounted')

    const load = async () => {
      if (state.tasks.length > 0) return // already cached
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        const res = await axios.get('https://jsonplaceholder.typicode.com/todos', {
          params: { _limit: 10 },
        })
        const base = res.data.map((t) => ({
          id: t.id,
          title: t.title,
          completed: t.completed,
        }))
        dispatch({ type: 'SET_TASKS', payload: base })
      } catch (err) {
        console.error(err)
        dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch tasks' })
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }
    load()

    // Unmount
    return () => {
      console.log('TaskList unmounted')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Lifecycle: tasks updated -> persist
  useEffect(() => {
    if (!state.tasks) return
    taskStorage.save(state.tasks)
    console.log('Tasks updated')
  }, [state.tasks])

  // Filtering: URL search params (?status=completed|active)
  const status = params.get('status') // null|completed|active

  const filtered = useMemo(() => {
    let list = state.tasks
    if (status === 'completed') list = list.filter((t) => t.completed)
    if (status === 'active') list = list.filter((t) => !t.completed)
    if (search.trim())
      list = list.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase())
      )
    return list
  }, [state.tasks, status, search])

  const addTask = () => {
    if (!title.trim()) return
    const newTask = { id: Date.now(), title: title.trim(), completed: false }
    dispatch({ type: 'ADD_TASK', payload: newTask })
    setTitle('')
    setShowAdd(false)
  }

  const toggleTask = (id) =>
    dispatch({ type: 'TOGGLE_TASK', payload: id })

  const deleteTask = (id) =>
    dispatch({ type: 'DELETE_TASK', payload: id })

  const setFilter = (value) => {
    const next = new URLSearchParams(location.search)
    if (!value) next.delete('status')
    else next.set('status', value)
    setParams(next, { replace: true })
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex flex-wrap gap-2 justify-content-between align-items-end mb-3">
          <div>
            <h3 className="mb-0">Tasks</h3>
            <small className="text-muted">Filter via URL params & search</small>
          </div>
          <div className="d-flex gap-2">
            <Form.Select
              value={status || ''}
              onChange={(e) => setFilter(e.target.value || null)}
            >
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </Form.Select>
            <Form.Control
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button onClick={() => setShowAdd((v) => !v)}>
              {showAdd ? 'Close' : 'Add'}
            </Button>
          </div>
        </div>

        {showAdd && (
          <div className="d-flex gap-2 mb-3">
            <Form.Control
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Button onClick={addTask}>Save</Button>
          </div>
        )}

        {state.loading ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner animation="border" />
          </div>
        ) : state.error ? (
          <div className="text-danger">{state.error}</div>
        ) : (
          <ListGroup>
            {filtered.map((t) => (
              <ListGroup.Item
                key={t.id}
                className="d-flex justify-content-between align-items-center"
              >
                <div className="d-flex align-items-center gap-2">
                  <Form.Check
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleTask(t.id)}
                  />
                  <Link
                    to={`/tasks/${t.id}`}
                    className={t.completed ? 'text-decoration-line-through' : ''}
                  >
                    {t.title}
                  </Link>
                </div>
                <div className="d-flex gap-2">
                  <Button
                    as={Link}
                    to={`/tasks/${t.id}/edit`}
                    variant="outline-secondary"
                    size="sm"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteTask(t.id)}
                  >
                    Delete
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
            {filtered.length === 0 && (
              <ListGroup.Item>No tasks found.</ListGroup.Item>
            )}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  )
}
