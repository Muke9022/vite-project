
const Child=({name})=>{
    return(
        <>
        <h3>Dj:{name}</h3>
        
        
        </>
    )



}
const Parent=()=>{
    const userName ='mukesh'
    return(
        <>
        <Child name={userName} />
        </>

        
    )
    }
   

export default Parent;