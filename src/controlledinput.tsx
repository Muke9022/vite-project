import React, { useState } from 'react';
import { Button } from 'react-bootstrap';

const SimpleForm = () => {
  const[name,setName]=useState('')
  const handleSubmit=(e)=>{
    e.preventDefault();
    alert(`hello,${name}`)
  }
  return(
    <div>
      <h3>controlled input</h3>
      <form onSubmit={handleSubmit}>
        <input value={name} placeholder='enter name here' onChange={(e)=>setName(e.target.value)}/>
        <button type='submit'>submit</button>
      </form>
    </div>
  )


}

export default SimpleForm;
