import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { createEngine } from '@ldesign/engine-core'
import { createReactAdapter, useEngineState, useEngineEvent } from '@ldesign/engine-react'
import './index.css'

// 初始化引擎
const engine = createEngine({
  adapter: createReactAdapter({ debug: true }),
  config: {
    name: 'React Engine App',
    version: '0.1.0',
  },
})

engine.init()

// 计数器组件
function Counter() {
  const [count, setCount] = useEngineState('counter', 0)

  return (
    <div className="card">
      <h3>计数器示例</h3>
      <p>当前计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <button onClick={() => setCount(count - 1)}>减少</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  )
}

// 事件演示组件
function EventDemo() {
  const [messages, setMessages] = useState<string[]>([])

  useEngineEvent('notification', (data: any) => {
    setMessages(prev => [...prev, `收到通知: ${data.message}`])
  })

  const sendNotification = () => {
    engine.events.emit('notification', {
      message: `消息 ${Date.now()}`,
    })
  }

  return (
    <div className="card">
      <h3>事件系统示例</h3>
      <button onClick={sendNotification}>发送通知</button>
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className="message">{msg}</div>
        ))}
      </div>
    </div>
  )
}

// 待办事项组件
function TodoList() {
  const [todos, setTodos] = useEngineState<Array<{id: number, text: string, done: boolean}>>('todos', [])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, done: false }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="card">
      <h3>待办事项列表</h3>
      <div className="todo-input">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="输入待办事项..."
        />
        <button onClick={addTodo}>添加</button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// 主应用
const App = () => {
  return (
    <div className="app">
      <header className="header">
        <h1>🚀 LDesign Engine - React</h1>
        <p>A JavaScript library for building user interfaces</p>
      </header>

      <main className="main">
        <Counter />
        <EventDemo />
        <TodoList />
      </main>

      <footer className="footer">
        <p>Powered by @ldesign/engine-react</p>
      </footer>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
