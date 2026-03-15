import React from "react";

const ConnectionCard = ({ connection }) => {
  const { firstName, lastName, age, gender, photoUrl, about } = connection;
  return (
    <div className="bg-black text-white w-1/2 flex p-3 rounded-lg my-2 ">
      <div className="">
        <img
          src={photoUrl}
          className="w-16 h-16 rounded-full mr-3"
          alt="photo"
        />
      </div>

      <div className="ml-3">
        <p className="text-xl"> {firstName + " " + lastName}</p>
        {age && gender && (
          <p className="text-gray-400">{age + " , " + gender}</p>
        )}

        <p>{about}</p>
      </div>
    </div>
  );
};

export default ConnectionCard;
