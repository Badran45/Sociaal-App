import React, { createContext, useEffect, useState } from "react";

export const authContext = createContext();

const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  function insertToken(tok) {
    setToken(tok);
  }
//   console.log(token, "contextdsdsd");
    useEffect(function(){
        if(localStorage.getItem("token")!=null){
            setToken(localStorage.getItem("token"))
        }
    },[])
    function logOut(){
        localStorage.removeItem("token")
        setToken(null)
    }

  return (
    <authContext.Provider value={{ token, insertToken ,logOut}}>
      {children}
    </authContext.Provider>
  );
};

export default AuthContextProvider;
