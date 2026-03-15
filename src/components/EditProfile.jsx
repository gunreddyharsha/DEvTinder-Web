import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import EachFeedCard from "./EachFeedCard";
import axios from "axios";
import { adduserData } from "../utilis/UserSlice";

const EditProfile = () => {
  const userData = useSelector((store) => store.user.userData);
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(userData?.firstName);
  const [lastName, SetLastName] = useState(userData?.lastName);
  const [age, SetAge] = useState(userData?.age);
  const [about, SetAbout] = useState(userData?.about);
  const [photoUrl, setPhotoUrl] = useState(userData?.photoUrl);
  const [gender, setGender] = useState(userData?.gender);
  const [showPopUp, setPopUp] = useState(false);
  const [errorMsg, showErrorMsg] = useState("");
  const handleEditProfile = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName) {
      return showErrorMsg("all fields are required");
    }
    try {
      const profileUpdate = await axios.patch(
        "http://localhost:9999/profile/edit",
        {
          firstName,
          lastName,
          age,
          about,
          photoUrl,
          gender,
        },
        { withCredentials: true },
      );
      console.log(profileUpdate);
      dispatch(adduserData(profileUpdate.data.loginUser));
      setPopUp(true);
      setTimeout(() => {
        setPopUp(false);
      }, 2000);
    } catch (err) {
      console.log(err.response.message);
    }
  };

  return (
    <div>
      {showPopUp && (
        <div className=" text-white text-center  flex justify-center">
          <div className="bg-green-600 w-[200px] p-3 rounded-lg absolute">
            <p>update Successfully</p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-center py-3">
        <div className="bg-black p-3 w-[400px] rounded-lg mr-5 flex flex-col items-center">
          <h1 className="text-white text-2xl font-semibold text-center ">
            Edit Profile
          </h1>
          <form className="m-2" onSubmit={handleEditProfile}>
            <div>
              <div className="my-1" onSubmit={handleEditProfile}>
                <label className="text-white ">FirstName: </label>
              </div>
              <input
                placeholder="Enter EmailId"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
                className="py-1 px-2 w-[300px] rounded-md"
              />
            </div>
            <div>
              <div className="my-3">
                <label className="text-white ">LastName: </label>
              </div>
              <input
                placeholder="Enter EmailId"
                type="text"
                onChange={(e) => SetLastName(e.target.value)}
                value={lastName}
                className="py-1 px-2 w-[300px] rounded-md"
              />
            </div>
            <div>
              <div className="my-3">
                <label className="text-white ">age: </label>
              </div>
              <input
                placeholder="Enter EmailId"
                value={age}
                onChange={(e) => SetAge(e.target.value)}
                className="py-1 px-2 w-[300px] rounded-md"
              />
            </div>
            <div>
              <div className="my-3">
                <label className="text-white ">photoUrl: </label>
              </div>
              <input
                placeholder="Enter photoUrl"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="py-1 px-2 w-[300px] rounded-md"
              />
            </div>
            <div>
              <div className="my-3">
                <label className="text-white ">Gender: </label>
              </div>
              <select
                className="py-1 px-2 w-[300px] rounded-md"
                onChange={(e) => setGender(e.target.value)}
                value={gender}
              >
                <option value="male">male</option>
                <option value="female">female</option>
                <option value="others">others</option>
              </select>
            </div>
            <div>
              <div className="my-3">
                <label className="text-white ">about: </label>
              </div>
              <textarea
                className="py-1 px-2 w-[300px] rounded-md"
                value={about}
                onChange={(e) => SetAbout(e.target.value)}
              ></textarea>
            </div>

            <div className="text-center mt-2">
              <button
                className="bg-blue-400 text-white px-3 py-2 rounded-md"
                type="submit"
              >
                Edit Profile
              </button>
            </div>
          </form>
          <p className="text-red-600">{errorMsg}</p>
        </div>
        <EachFeedCard
          user={{ firstName, lastName, age, about, gender, photoUrl }}
        />
      </div>
    </div>
  );
};

export default EditProfile;
