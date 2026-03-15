import axios from "axios";
import { useDispatch } from "react-redux";
import { updateRequests } from "../utilis/Requests";

const RequestCard = ({ req }) => {
  const dispatch = useDispatch();
  const { _id, firstName, lastName, age, gender, photoUrl } = req.fromUserId;

  const handleRequestReview = async (status, _id) => {
    console.log(status, _id);
    try {
      const reviewRequest = await axios.post(
        `http://localhost:9999/review/request/${status}/${_id}`,
        {},
        { withCredentials: true },
      );
      console.log(reviewRequest);
      dispatch(updateRequests(_id));
    } catch (err) {
      if (err.response?.status === 401) {
        console.log(err.response.message);
      }
    }
  };

  return (
    <div className="bg-black text-white w-1/3 flex justify-between items-center p-3 rounded-lg my-2">
      <div>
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
      </div>
      <div>
        <button
          className="bg-red-400 text-white px-3 py-2 rounded-md mr-3"
          onClick={() => handleRequestReview("rejected", req._id)}
        >
          reject
        </button>
        <button
          className="bg-green-400 text-white px-3 py-2 rounded-md ml-3"
          onClick={() => handleRequestReview("accepted", req._id)}
        >
          accept
        </button>
      </div>
    </div>
  );
};

export default RequestCard;
