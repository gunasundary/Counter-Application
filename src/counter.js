import { useState } from "react"
import './style.css'

function Counter()
{   const [count,setcount]= useState(0)
  
    function Increment()
    {  
        setcount(prev=>prev+1)
    }

    function decrement()
    {
        if (count>0){
        setcount(prev=>prev-1)
        }
    }
    function reset()
    {  
        setcount(0) 
    }
    return(
        <div className="container">
            <h1 style={{color:"blue"}}>Increment And Decrement</h1>
            <h1>{count}</h1>
            <div className="btns">
             <button onClick={Increment}>Increment</button>
            <button onClick={decrement} disabled={count === 0}>Decrement</button>
            <button onClick={reset}>Reset</button>
            </div>
             {count==0 && <p style={{color:"red"}}>Minimum limit reached</p>}
        </div>
    )
}
 export default Counter