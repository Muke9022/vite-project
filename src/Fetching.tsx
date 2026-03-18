import { useEffect, useState } from "react";

const UserList = () => {

const[users,setUsers]=useState([])

    useEffect(()=>{
        fetch('https://randomuser.me/api/?results=20')
        .then(req=>req.json())
        .then(data=>setUsers(data.results))
    },[])
    return(
        <>
        
        <h2>fetching</h2>
        <ul>
            {
                users.map((user,index)=>(
                    <li key={index}>{user.name.first} </li>
                ))
            }
        </ul>

        
        
        
        </>
    )
}

export default UserList;
