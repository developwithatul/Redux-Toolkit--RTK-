import { createSlice } from "@reduxjs/toolkit";

const counterSlice =createSlice({
    //in this Slice to discussed with  initial state 
     name :'counter',
    initialState:{
        value :0
    },
    reducers :{ // basically to say , it is the actions
        increment : (state) =>{
            state.value += 1
        },
        decrement : (state)=>{
            state.value -= 1
        },
        incrementByAmount : (state ,actions)=>{
            state.value +=actions.payload
        }
    }

})

export const  {increment,decrement,incrementByAmount } =counterSlice.actions
export default counterSlice.reducer