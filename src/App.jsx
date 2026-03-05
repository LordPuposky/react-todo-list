import { useEffect, useState } from "react"
import "./styles.css"; // Make sure you have the styles.css file in the same folder

export default function App() {
  /* --- STATE SECTION --- */

  // newItem stores the text from the input field.
  // It starts as an empty string.
  const [newItem, setNewItem] = useState("")

  // todos stores the array of objects.
  // We use a function inside useState to retrieve initial data from Local Storage.
  const [todos, setTodos] = useState(() => {
    const localValue = localStorage.getItem("ITEMS")
    if (localValue == null) return []
    return JSON.parse(localValue)
  })

  /* --- EFFECTS SECTION --- */

  // useEffect runs every time the [todos] array changes.
  // It saves the current list to Local Storage so it persists after refresh.
  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos))
  }, [todos])

  /* --- LOGIC FUNCTIONS --- */

  function handleSubmit(e) {
    e.preventDefault() // Prevents the page from refreshing on form submission
    if (newItem === "") return // Don't add empty items

    // When updating state that depends on the previous state,
    // we use a function (currentTodos) to ensure we have the latest data.
    setTodos(currentTodos => {
      return [
        ...currentTodos,
        { id: crypto.randomUUID(), title: newItem, completed: false },
      ]
    })

    setNewItem("") // Clear the input after adding
  }

  function toggleTodo(id, completed) {
    // We map through the array and only modify the object that matches the ID.
    // Remember: State is immutable, so we must return a NEW array and NEW object.
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed }
        }
        return todo
      })
    })
  }

  function deleteTodo(id) {
    // Filter creates a new array excluding the item with the matching ID.
    setTodos(currentTodos => {
      return currentTodos.filter(todo => todo.id !== id)
    })
  }

  /* --- JSX (UI) SECTION --- */
  return (
    <>
      <form onSubmit={handleSubmit} className="new-item-form">
        <div className="form-row">
          <label htmlFor="item">New Item</label>
          <input
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
            type="text"
            id="item"
          />
        </div>
        <button className="btn">Add</button>
      </form>

      <h1 className="header">Todo List</h1>

      <ul className="list">
        {/* Short-circuit evaluation: shows "No Todos" if the list is empty */}
        {todos.length === 0 && "No Todos"}

        {/* Mapping through the array to render each Todo item */}
        {todos.map(todo => {
          return (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={e => toggleTodo(todo.id, e.target.checked)}
                />
                {todo.title}
              </label>
              {/* Important: We pass a function reference () => deleteTodo(id) 
                  to prevent it from running immediately on render */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}