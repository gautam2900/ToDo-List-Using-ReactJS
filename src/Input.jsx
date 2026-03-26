import React, { useRef } from 'react'

export default function Input({ setItem }) {
    const inputRef = useRef()
    function inputHandler() {
        let value = inputRef.current.value.trim()
        if (value == "") {
            alert("Empty Value")
        }
        setItem(value)
        inputRef.current.value = " "
    }
    return (

        <>

            <div className="text-center mb-3 todo-header">📝 My To-Do List</div>
            <div className="input-group mb-3">


                <input ref={inputRef}
                    type="text"
                    className="form-control"
                    placeholder="Add a new task..."
                />


                <button onClick={inputHandler} className="btn btn-primary">Add</button>
            </div>


        </>

    )
}
