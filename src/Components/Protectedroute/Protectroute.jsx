import { Navigate } from "react-router-dom"

export default function Protectroute({children}) { 

   if(localStorage.getItem('usertoken')){
     return children
   }
  return <Navigate to={'/login'}/>
}
