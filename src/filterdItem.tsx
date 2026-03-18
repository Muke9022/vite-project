import { useState } from 'react';

const SearchFilter = () => {
  const[search,setSearch]=useState("")
  const items=[
    'mango','pineapple','chiku','apple','custerdapple'
  ];
  const filterdItems=items.filter((item)=>item.toLowerCase().includes(search.toLowerCase()))
 return(
  <>
  <h2>filterdItems</h2>
  <input type='text' value={search} placeholder='type here' onChange={(e)=>setSearch(e.target.value)}/>
  
  <ul>
    {
       filterdItems.map((item,index)=>(
        <li key={index}>
                {item}
        </li>
       ))
    }
  </ul>
  </>
 )
}

export default SearchFilter;
