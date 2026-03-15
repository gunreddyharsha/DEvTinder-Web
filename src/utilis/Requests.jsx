import { createSlice } from "@reduxjs/toolkit";

const requestsSlice=createSlice({
    name:"requests",
    initialState:{
        requests:null
    },
    reducers:{
        addRequests:(state,action)=>{
            state.requests=action.payload
        }
        ,removeRequests:(state)=>{
            state.requests=null
        },
        updateRequests:(state,action)=>{
            state.requests=state.requests.filter(req=>req._id!==action.payload)
        }
    }
})
export const { addRequests, removeRequests, updateRequests } = requestsSlice.actions; 
export default requestsSlice.reducer