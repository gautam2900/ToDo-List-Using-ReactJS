import React from 'react'

export default function ToDoList({ items, removeItems }) {

    return (
        <ul className="list-group">
            {
                items.map((data, index) => {
                    return (
                        <li key={index} className="list-group-item d-flex align-items-center">
                            <span className="task-text">{data}</span>
                            <div className="task-actions ms-auto">
                                <button onClick={() => removeItems(index)} className="btn btn-sm btn-outline-danger">Delete</button>
                            </div>
                        </li>
                    )
                })
            }

        </ul>
    )
}
