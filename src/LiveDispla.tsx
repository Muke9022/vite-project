import { useState } from "react";

const LiveDisplay=()=>{
  const[search,setSearch]=useState("")
return(
<>
<h2>live display</h2>
<input type="text" value={search} placeholder="enter here" onChange={(e)=>setSearch(e.target.value)}/>
<h3>{ search}</h3>


</>
)



}



    
    
  
export default LiveDisplay;