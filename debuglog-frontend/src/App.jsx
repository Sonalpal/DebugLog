import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feed from "./pages/Feed";
import New from "./pages/New";
import OwnDashboard from "./pages/OwnDashboard"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Feed />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/new" element={<New />} />
      <Route path="/dashboard" element={<OwnDashboard/>}></Route>
    </Routes>
  );
}

export default App;
