import { useState } from "react"
import useCustomMemo from "./components/UseCustomMemo";

function App() {
  let [c1 , setC1] = useState(0);
  let [multiple , setMultiple] = useState(1);

  let squareFunc = ()=>{
    console.log("i am called");
      return c1 * multiple;
  }
  let memoizedValue = useCustomMemo(squareFunc  ,[c1 , multiple]);
  return (
    <>
        <button onClick={()=>{setC1((c)=>c+1)}}> Counter Increment  </button> <br></br><br></br>
        <span>{c1}</span> *  <input type="number" value={multiple} onChange={(e)=>{setMultiple(e.target.value)}}></input>  = 
        <span>{memoizedValue}</span>
        
    </>
  )
}

export default App
