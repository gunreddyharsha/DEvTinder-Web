import React, { useEffect } from "react";
import Header from "./Header";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { adduserData } from "../utilis/UserSlice";

const Body = () => {
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.userData);
  const navigate = useNavigate();

  const fetchProfileData = async () => {
    if (userData) return;
    try {
      const profileData = await axios.get("http://localhost:9999/profileview",{
        withCredentials: true,
      }); 
      console.log("body")
      console.log(profileData)
      dispatch(adduserData(profileData.data.userData));
      navigate("/feed")
    } catch (err) {
      if (err.status === 401) { 
        console.log(err.message)
        navigate("/login");
      }
      //console.error(err);
    }
  };
  useEffect(() => {
    fetchProfileData();
  }, []);
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default Body;
