import type { User } from "@neondatabase/neon-js/auth/types";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authClient } from "../lib/auth";

interface AuthContextType{
    user:User | null,
}

const AuthContext=createContext<AuthContextType | null>(null)

const AuthProvider=({children}:{children:ReactNode})=>{

    const [neonUser,setNeonUser]=useState<any>(null);


    useEffect(()=>{
        const loadUser=async ()=>{
        try{    
            const result=await authClient.getSession();
            if(result && result.data){
                setNeonUser(result.data.user);
            }else{
                setNeonUser(null);
            }
        }catch(error){
            setNeonUser(null);
        }
    }
        loadUser();
    },[])

    return <AuthContext.Provider
        value={{user:neonUser}}
    >{children}</AuthContext.Provider>
}


export default AuthProvider;

export function useAuth(){
    const context=useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}