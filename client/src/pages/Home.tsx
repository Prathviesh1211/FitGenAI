import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const {user,isLoading}=useAuth();

  if(user && !isLoading){
    return <Navigate to={''}/>
  }
  return (
    <div>
      HOPME PAGE
    </div>
  )
}

export default Home
