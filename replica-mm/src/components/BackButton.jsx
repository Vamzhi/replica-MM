import React from 'react'
import { Link } from 'react-router-dom';    

const BackButton = () => {
  return (
   <>
   <div className="absolute top-6 right-10">
          <Link
            to="/about"
            className="text-gray-300 hover:text-white  text-[20px] transition"
          >
            About
          </Link>
        </div>
   </>
  )
}

export default BackButton