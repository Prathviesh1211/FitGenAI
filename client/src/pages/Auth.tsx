import { AuthView } from '@neondatabase/neon-js/auth/react'
import { useParams } from 'react-router-dom'

const Auth = () => {
  const {pathname}=useParams();
  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
      <div className="max-w-md w-full ">
        {/* <AuthView pathname={pathname} className=''/> */}
        <AuthView
  pathname={pathname}
  className={`
    text-white 
    [&_*]:text-white
    [&_button[type="submit"]]:!bg-lime-400 
    [&_button[type="submit"]]:!text-black
  `}
/>
      </div>
    </div>
  )
}

export default Auth
