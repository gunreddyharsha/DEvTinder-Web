import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utilis/Requests";
import RequestCard from "./RequestCard";

const ConnectionsREquests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests.requests);
  const requestsData = async () => { 
    if (requests) return
    try {
      const data = await axios.get(
        "http://localhost:9999/user/connections/review",
        {
          withCredentials: true,
        },
      );

      dispatch(addRequests(data.data.data));
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    requestsData();
  }, []);
  if (!requests) return;
  if (requests.length === 0) {
    return (
      <h1 className="text-xl text-center font-semibold">
        No Connection Requests
      </h1>
    );
  }
  //console.log(requests);
  return (
    <div className="flex flex-col items-center ">
      <h1 className="text-2xl font-semibold my-2">Connections Requests</h1>
      {requests.map((each) => (
        <RequestCard req={each} key={each._id} />
      ))}
    </div>
  );
};

export default ConnectionsREquests;
