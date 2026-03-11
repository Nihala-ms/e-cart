import { createSlice } from "@reduxjs/toolkit";

const whishlistSlice=createSlice({
    name:"whishlist",
    initialState:{
        whishlist:[]
    },
    reducers:{
        addtoWhishlist:(state,action)=>{
            state.whishlist.push(action.payload)
        }
    }
})

export const{addtoWhishlist}=whishlistSlice.actions
export default whishlistSlice.reducer