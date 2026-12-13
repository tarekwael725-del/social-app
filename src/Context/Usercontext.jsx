import { createContext } from "react";
import { useState } from "react";


export let Usercontext=createContext()

export default function Usercontextprovider({children}){

    const [Userlogin, setUserlogin] = useState(localStorage.getItem('usertoken'));

    return  <Usercontext.Provider value={{Userlogin,setUserlogin}}>
        {children} 
    </Usercontext.Provider>
}                       

