import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { deleteUserData } from "../utilis/UserSlice";
import { removeFeed } from "../utilis/FeedSlice";
import { removeConnectionData } from "../utilis/ConnectionSlice";
import { removeRequests } from "../utilis/Requests";

const HeaderLinks = [
  {
    id: 1,
    link: "feed",
  },

  {
    id: 2,
    link: "profile",
  },
  {
    id: 3,
    link: "connections",
  },
  {
    id: 4,
    link: "requests",
  },
];
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); 
  const [headerLinkId,setHeaderLinkId]=useState(1)
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:9999/logout",
        {},
        { withCredentials: true },
      );
      dispatch(deleteUserData());
      dispatch(removeFeed());
      dispatch(removeConnectionData());
      dispatch(removeRequests());
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="flex items-center py-4 px-3 text-white bg-gray-700 justify-between">
      <div>
        <Link to="/feed">
          <h1 className="text-xl twxt-white ">DevTinder</h1>
        </Link>
      </div>
      <ul className="flex">
        {HeaderLinks.map((each) => { 
          const selectlink = each.id === headerLinkId?"bg-gray-500 rounded-lg":""
         
          return (
            <Link to={"/" + each.link} key={each.id} onClick={()=>setHeaderLinkId(each.id)}>
              <li className={`text-white mr-6  px-3 py-1 ${selectlink} hover:bg-gray-400 rounded-lg`} >{each.link} </li>
            </Link>
          );
        })}
      </ul>
      <button
        onClick={handleLogout}
        className="bg-red-400 text-white px-3 py-2 ml-3 rounded-md"
      >
        logout
      </button>
    </div>
  );
};

export default Header;
