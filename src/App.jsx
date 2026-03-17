import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement,increment ,incrementByAmount } from './redux/features/counterSlice'
const App = () => {

  // action dispatch ,click button to change state
  const dispatch = useDispatch() 
   // show the current value ,count ki current value  
  const count = useSelector((state)=>state.counter.value)  

  const [Num ,setNum] = useState(10) // use two way binding in react topic
  return (
    <div>
      <h1>Redux toolkit learning </h1><br />
      <h1 className='countNumber'>{count}</h1>  
      <button onClick={()=>{
        dispatch(increment())
      }}>
        Increment
      </button>
      <button onClick={()=>{
        dispatch(decrement())
      }}>
        Decrement
        </button>
      <input 
        value={Num}
        type="Number" 
        onChange={(e)=>{
          setNum(e.target.value)
        }}
      
      />
      <button onClick={()=>{
        dispatch(incrementByAmount(Number(Num)))
      }}>
        Increment by Amount
      </button>
    </div>
  )
}

export default App
