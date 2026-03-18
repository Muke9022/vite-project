


import React, { useState } from "react";

const BasicForm = () => {

 const [name,setName]=useState("");
 const[email,setEmail]=useState("");
 const[password,setPassword]=useState("");
 const[error,setError]=useState("");
 const [submitted,setSubmitted]=useState(false);
 //it aviod the auto reloading
 const handleSubmit=(e)=>{
    e.preventDefault();

    if(!name||!email|| !password){
        setError("All fileds are required");
        setSubmitted(false);
    }else if(password.length<6){
        setError("password must be at least 6 characters");
        setSubmitted(false);

    }else{
        setError("");
        setSubmitted(true);
    }
 };

 return(
    
    <div style={{margin:100}}>
        <h2>FORM VALIDATION</h2>
      <form onSubmit={handleSubmit}>
     <input type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)}/>
     <br></br>
     <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <br></br>

     <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
          <br></br>

     <button type="submit">Submit</button>



      </form>
  {
    error&&<p style={{color:"red"}}>{error}</p>
  }
  {
    submitted&&(
        <div>
            <h4>submitted Data:</h4>
            <p>{name}</p>
             <p>{email}</p>
             <p>{password}</p>


        </div>
    )
  }


    </div>
    
    
 )
      
}

export default BasicForm;
