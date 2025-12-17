import React from 'react'
import { Link } from 'react-router-dom';    

const BackButton = () => {
  return (
   <>
   <div className="absolute font-schibsted top-5 right-10">
          <Link
            to="/about"
            className="text-white hover:text-[#ababab] font-semibold  text-[24px] transition"
          >
            About
          </Link>
        </div>
   </>
  )
}

export default BackButton