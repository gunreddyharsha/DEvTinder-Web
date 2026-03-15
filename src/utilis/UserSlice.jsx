import { createSlice } from "@reduxjs/toolkit";

const UserSlice=createSlice({
    name:"user",
    initialState:{
        userData:""
    },
    reducers:{
        adduserData:(state,action)=>{
        state.userData=action.payload
        },
        deleteUserData:(state,action)=>{
            state.userData=action.payload
        }
    }
}) 
 export  const {adduserData,deleteUserData}=UserSlice.actions ;
 export default UserSlice.reducer;
