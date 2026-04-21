import React from 'react'
import { useParams } from 'react-router-dom'

const Account = () => {
  const {pathname}=useParams<{pathname:string}>();
  return (
    <div>
      Account details {pathname} here!!!
    </div>
  )
}

export default Account
