import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menubar from "./Components/Menubar/Menubar.jsx";

import Dashboard from "./Pages/Dashboard/Dashboard.jsx";
import Explore from "./Pages/Explore/Explore.jsx";
import ManageCategories from "./Pages/Manage Categories/ManageCategories.jsx";
import ManageItems from "./Pages/ManageItems/ManageItems.jsx";
import ManageUsers from "./Pages/ManageUsers/ManageUsers.jsx";
import Login from "./Pages/Login/Login.jsx";
import Register from "./Components/Register/Register.jsx";

const App = () => {
  return (
    <Router>
      <Menubar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/items" element={<ManageItems />} />
        <Route path="/category" element={<ManageCategories />} />
        <Route path="/users" element={<ManageUsers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
