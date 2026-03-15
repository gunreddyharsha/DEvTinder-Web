import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Feed from "./components/Feed";
import Body from "./components/Body";
import { Provider } from "react-redux";
import AppStore from "./utilis/AppStore";
import Profile from "./components/Profile";
import Connections from "./components/Connections";
import ConnectionsREquests from "./components/ConnectionsREquests";


function App() {
  return (
    <>
      <Provider store={AppStore}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/Connections" element={<Connections />} />
              <Route path="/requests" element={<ConnectionsREquests />} />
              <Route path="/signup" element={<Signup />}/>
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
