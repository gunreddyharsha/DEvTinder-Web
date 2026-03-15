import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { adduserData } from "../utilis/UserSlice";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("rohith@gmail.com");
  const [password, setPassword] = useState("Rohith@123");
  const [errorMsg, seterrorMsg]=useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userData = await axios.post(
        "http://localhost:9999/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );
       console.log("header");
      
      console.log(userData);
      dispatch(adduserData(userData.data));
      navigate("/feed");
    } catch (err) {
      if (err.status === 401) {
        seterrorMsg("invalid Credentials");
       
      }
      //console.log(err.response.data.message);
    }
  };
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="bg-black w-[400px] p-4 flex flex-col items-center rounded-lg">
        <h1 className="text-white text-2xl font-semibold text-center py-3">
          Login
        </h1>
        <form onSubmit={handleLogin}>
          <div className="my-3">
            <label className="text-white ">Email: </label>
          </div>
          <input
            placeholder="Enter EmailId"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <div className="my-3">
            <label className="text-white">Password</label> <br />
          </div>
          <input
            placeholder="EnterPassword"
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
            <Link to="/signup">
              <p className="mt-2 text-white">
                new User?<span className="text-blue-500"> Sign Up </span>{" "}
                here
              </p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
