import React, { useState } from "react";

export default function Todos() {
const[list,setList]=useState([])
const[task,setTask]=useState("")

const addTask=()=>{
    if(!task.trim())return
    setList([...list,task])
    setTask("")
}
const deleteTask=(index)=>{
    setList(list.filter((_,i)=>i!==index))
}

    return(
        <>
        
        
        <h3>Todo App</h3>
        <input type="text" placeholder="enter here"  value={task}  onChange={(e)=>setTask(e.target.value)}/>
        <button  onClick={addTask}>Add</button>
        
        <ul>
            {
                list.map((task,index)=>(
                    <li key={index}>{task} <button onClick={()=>deleteTask(index)}></button> </li>
                ))
            }
        </ul>
        </>
    )
}
