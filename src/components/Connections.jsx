import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnectionsData } from "../utilis/ConnectionSlice";
import ConnectionCard from "./ConnectionCard";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.Connections);
  const getConnections = async () => {
    try {
      const connectionsData = await axios.get(
        "http://localhost:9999/user/totalConnections",
        {
          withCredentials: true,
        },
      );
      //console.log(connectionsData.data.data);
      dispatch(addConnectionsData(connectionsData.data.data));
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    getConnections();
  }, []);
  console.log(connections);
  if (!connections.connectionsData) return;
  if (connections.connectionsData.length === 0) {
    return <h1 className="text-xl text-center font-semibold">No Connections</h1>;
  }
  return (
    <div className="flex flex-col items-center ">
      <h1 className="text-2xl font-semibold my-2">Connections</h1>
      {connections.connectionsData.map((each) => (
        <ConnectionCard connection={each} key={each._id} />
      ))}
    </div>
  );
};

export default Connections;
