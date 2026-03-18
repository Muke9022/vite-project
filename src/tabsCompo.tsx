import React, { useState } from 'react';

function Tabss() {
    const [activeTab,setActiveTab]=useState(0);
    const tabs=['Tab 1','Tab 2','Tab 3'];
    const contents=['content 1','content 2','content 3',];
 return(

<div>
    <h2>tab switching</h2>
    <div>
        {tabs.map((tab,index)=>(
          <button key={index} onClick={()=>setActiveTab(index)} >{tab}</button>
        ))}
       
    </div>
</div>


 )
}
export default Tabss;
