import React from 'react'
import { useParams } from 'react-router'

function User() {
    const {userid} = useParams()
  return (
    <div
    className='bg-gray-800 text-white text-3xl items-center text-center'
    >User: {userid}</div>
  )
}

export default User