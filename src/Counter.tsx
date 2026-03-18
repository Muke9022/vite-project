import { useState } from "react"



export default function counter(){
    const[count,setCounter]=useState(0)
    return(<>
    
    
    <h2>counter App</h2>
    <button onClick={()=>setCounter(count+1)}>+</button>
    <h1>{count}</h1>
    <button onClick={()=>setCounter(count-1)}>-</button>
    <button onClick={()=>setCounter(0)}>Reset</button>
    
    </>)
}






   


        
        
        
        
    
