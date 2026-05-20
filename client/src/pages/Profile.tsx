import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const {user,isLoading}=useAuth();
  const plan=false;

  if(!user && !isLoading){
    return <Navigate to='/auth/sign-in'/>
  }

  if(!plan){
    return <Navigate to='/onboarding'/>

  }

  return (
    <div>
      Yoour Profile page!!!!
    </div>
  )
}

export default Profile
