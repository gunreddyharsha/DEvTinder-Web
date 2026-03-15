import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { adduserData } from "../utilis/UserSlice";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrormsg] = useState(""); 
  const navigate=useNavigate()
const dispatch=useDispatch()
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const signupData = await axios.post(
        "http://localhost:9999/signup",
        { firstName, lastName, email, password },
        { withCredentials: true },
      );
      console.log(signupData.data.userData); 
       dispatch(adduserData(signupData.data.userData));
       navigate("/profile")
    } catch (err) {
      console.log(err.response?.status);
      if (err.response?.status === 400) {
        setErrormsg(err.response?.data?.message);
      }
    }
  };
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="bg-black w-[400px] p-4 flex flex-col items-center rounded-lg">
        <h1 className="text-white text-2xl font-semibold text-center py-3">
          Sign Up
        </h1>
        <form onSubmit={handleSignup}>
          <div className="my-1">
            <label className="text-white ">FirstName: </label>
          </div>
          <input
            placeholder="Enter firstname"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setFirstName(e.target.value)}
            value={firstName}
          />
          <div className="my-1">
            <label className="text-white ">LastName: </label>
          </div>
          <input
            placeholder="Enter lastname"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => SetLastName(e.target.value)}
            value={lastName}
          />

          <div className="my-1">
            <label className="text-white ">Email: </label>
          </div>
          <input
            placeholder="Enter EmailId"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <div className="my-1">
            <label className="text-white">Password</label> <br />
          </div>
          <input
            placeholder="Enter Password"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <br />
          <div className="text-center my-4">
            <button
              type="submit"
              className="bg-blue-400 text-white px-3 py-2 rounded-md"
            >
              Login
            </button>
            <p className="text-red-500 mt-2">{errorMsg}</p>
            <Link to="/login">
              <p className="mt-2 text-white">
                new User?<span className="text-blue-500"> Sign In </span> here
              </p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
