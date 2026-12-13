import { Navigate } from "react-router-dom"

export default function Authroute({children}) {
  if(!localStorage.getItem('usertoken')){
    return children
  } 
  return <Navigate to={'/home'}/>
}
