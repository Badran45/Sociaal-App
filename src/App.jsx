import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./../node_modules/@fortawesome/fontawesome-free/css/all.min.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home/Home";
import Register from "./Components/Register/Register";
import Login from "./Components/Login/Login";
import Layout from "./Components/Layout/Layout";
import { Toaster } from "react-hot-toast";
import AuthContextProvider from "./Context/AuthContextProvider";
import ProtuctedRoute from "./Components/ProtectedRoute/ProtuctedRoute";
import Profile from "./Profile/Profile";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from "./PostDetails/PostDetails";

function App() {
  const [count, setCount] = useState(0);
   const client = new QueryClient()

  const router = createBrowserRouter([
    {path:"", element:<Layout/>,children:[
      {
      index:true,
      element:  <ProtuctedRoute><Home/></ProtuctedRoute>,
    },
      {
    path:"/profile",
      element:  <ProtuctedRoute><Profile/></ProtuctedRoute>,
    },
      {
    path:"/postdetails/:id",
      element:  <ProtuctedRoute><PostDetails/></ProtuctedRoute>,
    },

    { path: "register", element: <Register /> },
    { path: "login", element: <Login /> },
    { path: "*", element: <h2> Error 4 0 4 </h2> },
    ]}
  ]);

  return (
    <AuthContextProvider>
      <QueryClientProvider client={client}>

    <Toaster/>
      <RouterProvider router={router} />

      </QueryClientProvider>
    </AuthContextProvider>
  );
}

export default App;
