import { useState } from "react";





const ToggleText=()=>{
   const[view,setView]=useState(true)

   return(
      <>
      <h3> Toggle View </h3>
      
      <button onClick={()=>setView(!view)}>click</button>
      
      {view&&<p>nad karti kay</p>}
      </>
   )

}
    
export default ToggleText;