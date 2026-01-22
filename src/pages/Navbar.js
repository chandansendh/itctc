import React from "react";
import { logout, getUser } from "../components/auth";
import { useNavigate } from "react-router-dom";

function Navbar(){

    const navigate= useNavigate();

    return (
      <div className="bg-blue-700 h-16 flex items-center relative px-4 text-white">
        {/* Center Text */}
        <div
          className="absolute left-1/2 -translate-x-1/2 font-bold text-2xl animate-pulse
  [text-shadow:0_0_5px_#fff,0_0_15px_#60a5fa,0_0_30px_#60a5fa]"
        >
          Welcome to IRCTC
        </div>

        {getUser()?(<button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="ml-auto bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-semibold"
        >
          Logout
        </button>):(<></>)}
        {/* <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="ml-auto bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-semibold"
        >
          Logout
        </button> */}
      </div>
    );
}

export default Navbar;