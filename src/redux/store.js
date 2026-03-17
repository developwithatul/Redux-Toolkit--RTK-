import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './features/counterSlice' //default thinks to use any name in react features

export const store =configureStore({  // Redux store , now uses all app to rap in main file to used every where
    reducer:{
         counter:counterReducer
    }
})