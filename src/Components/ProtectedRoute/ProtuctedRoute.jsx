import React, { createContext } from 'react'
import { Navigate } from 'react-router-dom'

const ProtuctedRoute = ({children}) => {




   if(localStorage.getItem("token")==null){
    return <Navigate to="/login"/>
   }





  return (
       <>
       
       {children}
       </>
  )
}

export default ProtuctedRoute