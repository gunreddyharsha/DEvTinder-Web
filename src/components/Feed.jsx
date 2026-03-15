import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUserFeed } from "../utilis/FeedSlice";
import EachFeedCard from "./EachFeedCard";

const Feed = () => {

  const dispatch = useDispatch();
  const feed = useSelector((store) => store.userFeed.userFeed);

  const getFeedData = async () => { 
    if (feed) return
    const userFeed = await axios.get("http://localhost:9999/feed", {
      withCredentials: true,
    });
    dispatch(addUserFeed(userFeed?.data?.data));
  };
  useEffect(() => {
    getFeedData();
  }, []); 
  
  return <div className="flex justify-center">{feed && <EachFeedCard user={feed[0]} />}</div>;
};

export default Feed;
