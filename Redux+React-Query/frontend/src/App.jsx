import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./Components/HomePage";
import PublicNavbar from "./Components/PublicNavbar";
import Login from "./Components/Login";
import { useSelector } from "react-redux";
import Register from "./Components/Register";
import UserProfile from "./Components/UserProfile";
import PrivateNavbar from "./Components/PrivateNavbar";

const App = () => {
  const userData = useSelector((state) => state?.auth?.user);
  return (
    <>
      <BrowserRouter>
        {/* navbar */}
        {userData ? <PrivateNavbar /> : <PublicNavbar />}
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
