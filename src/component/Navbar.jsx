import React, { useState } from 'react'

export default function Navbar(props) {
    
    let [count, setCount] = useState(0);
    function increrement(){
        return setCount(count + 10) 
    }
    function min(){
        if (count<=0){
            setCount(count=0)

        }else{

            setCount(count - 10)
        }
    }
    console.log(props)
  return (

    <>
<h1> hello {props.name}</h1>
     <div style={{color:"red",backgroundColor:"green"}}>Navbar</div>
    <div className="navbar">
  navbar2
</div>
  <h1>{count}</h1>
      <button onClick={increrement}>+</button>
      <button onClick={min}>-</button>

    </>
   
  )
}
