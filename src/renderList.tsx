



export default function RenderList(){
  const fruits=[
    'mango','lemon','matki','potato'
  ]
    return(
      <>
      <h3>Render List</h3>

      <ul>
        {
          fruits.map((fruit,index)=>(
            <li key={index}>{fruit}</li>
          ))
        }
      </ul>
      </>
    )
    
}