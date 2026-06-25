"use client"
import { useState } from "react";
import Navbar from "./components/Navbar";


export default function Home() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const handleChng = (e) => {
   setTodo(e.target.value)
  }

   const handleAdd = () => {
    setTodos([...todos,{todo , isCompleted:false}])
    setTodo("")
    console.log(todos)
  }

   const handleEdit = (index) => {

    setTodo(todos[index].todo);
    handleDlt(index)
    
  }

   const handleDlt = (index) => {

    const newTodos = todos.filter((_,i)=>i!==index)
    setTodos(newTodos)
    
    
  }

  return (
    <>
    <Navbar/>
    <div className="container bg-sky-100 mx-auto  p-5 mt-2 min-h-[80vh] rounded-sm">
       <div className="add-todo mt-2">
        <h2 className="font-bold  text-lg">ADD TODO</h2>
        <input className="bg-white w-1/2" onChange={handleChng} value={todo} type="text" />
        <button onClick={handleAdd} className="bg-sky-900 text-white p-1 rounded-sm m-6">ADD</button>
       </div>
        <h2 className="font-bold text-lg">YOUR TODOS</h2>
       <div className="todos">
        {todos.map((item,index)=>{
        return <div key={index} className="todo flex justify-between mt-2">
          <div >{item.todo}</div>
          <div className="buttons flex justify-between gap-5">
            <button onClick={()=>handleEdit(index)} className="bg-sky-900 text-white p-1 rounded-sm">EDIT</button>
            <button onClick={()=>handleDlt(index)} className="bg-sky-900 text-white p-1 rounded-sm">DELETE</button>
          </div>
        </div>
        })}
       </div>
    </div>
    </>
  );
}
