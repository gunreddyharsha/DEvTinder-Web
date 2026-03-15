import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "./UserSlice";
import FeedSlice from "./FeedSlice";
import ConnectionSlice from "./ConnectionSlice"
import requestsSlice from "./Requests"
const AppStore = configureStore({
  reducer: {
    user: UserSlice,
    userFeed: FeedSlice,
    Connections: ConnectionSlice,
    requests: requestsSlice,
  },
});
export default AppStore;
