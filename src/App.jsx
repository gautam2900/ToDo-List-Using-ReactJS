import ToDoList from './ToDoList'
import Input from './Input'
import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([]);
  function setItem(data) {
    setItems([...items, data])
  }
  function removeItems(index) {
    const newArray = items.filter((_, i) => i !== index);
    setItems(newArray);
  }
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card todo-card p-4 w-100" style={{ maxWidth: 500 }}>

        <Input setItem={setItem} />
        <ToDoList removeItems={removeItems} items={items} />

      </div>
    </div>

  )
}
