import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { removeUserONFeed } from "../utilis/FeedSlice";

const EachFeedCard = ({ user }) => {
  const { _id, firstName, lastName, age, gender, about, photoUrl } = user;
  const dispatch = useDispatch();
  const handleSendRequest = async (status, _id) => {
    try {
      const data = await axios.post(
        "http://localhost:9999/connection/send/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      console.log(data);
      dispatch(removeUserONFeed(_id));
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="ml-5">
      <div className="bg-black w-[300px] rounded-lg pb-3">
        <img
          src={
            photoUrl ||
            "https://tse2.mm.bing.net/th/id/OIP.svSxRO1pZnNQljHQSXT9pAHaHa?pid=Api&P=0&h=180"
          }
          alt="photr"
          className="w-[300px] h-[250px] rounded-lg"
        />
        <h1 className="text-white text-lg m-1 px-1">
          {firstName + " " + lastName}
        </h1>
        {age && (
          <p className="text-gray-400  mx-1 px-1">{age + " years old  "}</p>
        )}

        <p className="text-gray-400  mx-1 px-1">{gender}</p>
        <p className="text-white m-1 px-1">{about}</p>
        <div className="text-center mt-3">
          <button
            className="bg-red-400 px-3 py-2 rounded-md mr-4"
            onClick={() => handleSendRequest("ignored", _id)}
          >
            Ignore
          </button>
          <button
            className="bg-green-400 px-3 py-2 rounded-md ml-4"
            onClick={() => handleSendRequest("interested", _id)}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default EachFeedCard;
