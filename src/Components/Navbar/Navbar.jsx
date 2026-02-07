import React, { useContext } from "react";
import { Link, Navigate, NavLink, useNavigate } from "react-router-dom";
import { authContext } from "../../Context/AuthContextProvider";

const Navbar = ({}) => {
  const { token , logOut:authlogout } = useContext(authContext);
  

   const navigate = useNavigate()
   function logOut(){
  authlogout()
  navigate("/login")
}
    
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        {token ? (
          <NavLink
            to="/"
            className="btn btn-ghost text-xl text-blue-600 font-medium"
          >
            Linked Posts
          </NavLink>
        ) : (
          <NavLink
            to="/login"
            className="btn btn-ghost text-xl text-blue-300 font-medium"
          >
           LoginFirst
          </NavLink>
        )}
      </div>
     {token? <div className="flex gap-2">
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
           
            <li>
              <button onClick={logOut}>Logout</button>
            </li>
             <li>
              <Link to="/profile" className=" ">Profile </Link>
            </li>
          </ul>
        </div>
      </div>:
      <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <li>
              <Link to="/login" className=" text-blue-300 font-medium">login </Link>
            </li>
      <li>
              <Link to="/register" className=" text-blue-300 font-medium">register </Link>
            </li>
    </ul>
  </div>}
    </div>
  );
};

export default Navbar;
