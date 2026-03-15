import { createSlice } from "@reduxjs/toolkit";

const ConnectionSlice=createSlice({
    name:"ConnectionSlice",
    initialState:{
        connectionsData:null
    },
    reducers:{
        addConnectionsData:(state,action)=>{
            state.connectionsData=action.payload
        },
        removeConnectionData:(state)=>{
            state.connectionsData=null
        }
    }
}) 
export const {addConnectionsData,removeConnectionData}=ConnectionSlice.actions 
export default ConnectionSlice.reducer
