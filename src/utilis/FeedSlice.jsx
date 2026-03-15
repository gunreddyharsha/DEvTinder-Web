import { createSlice } from "@reduxjs/toolkit";


const FeedSlice=createSlice({
    name:"Feed",
    initialState:{
        userFeed:null
    },
    reducers:{
        addUserFeed:(state,action)=>{
            state.userFeed=action.payload
        }
        ,removeFeed:(state)=>{
            state.userFeed=null
        },
        removeUserONFeed:(state,action)=>{
            state.userFeed=state.userFeed.filter(each=>each._id!==action.payload)
        }
    }
})
export const { addUserFeed, removeFeed, removeUserONFeed } = FeedSlice.actions; 
export default FeedSlice.reducer