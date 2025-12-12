import React from 'react'

const Sidebar = () => {
  return (
    <div className='min-h-screen pl-9 w-100'>
        <div className=' font-grotesk  pt-5 pb-4  '>
        <h1 className='text-2xl  font-semibold font-grotesk' >Alexandra Moore,</h1>
        <p className='text-gray-300 text-2xl'>Senior Producer</p>
        <hr className='mt-40 border-neutral-700'/> 
        

        
        
    </div>
    <div className='sticky top-0 pt-5'>
        
        <p className=' pr-15 text-white mb-19 pl-2 text-[16px] font-medium'>A seasoned Senior Producer with 10+ years of experience, I excel in leading complex marketing and design projects from concept to completion.</p>
        
        <div className=' text-[12px] font-bold font-grotesk text-gray-300'>
            <hr className=' border-neutral-700' />
            <a  className='px-2 py-2.5  block  hover:bg-white hover:text-black transition-all duration-200 ' href="mailto:hello@figma.com">hello@figma.com ↗</a>
            <hr className=' border-neutral-700' />
            <a  className='px-2 py-2.5  block  hover:bg-white hover:text-black transition-all duration-200 ' href="https://www.figma.com/sites/">(555) 123-4567 ↗</a>
            <hr className=' border-neutral-700' />
            <a  className='px-2 py-2.5  block  hover:bg-white hover:text-black transition-all duration-200 ' href="https://www.linkedin.com/company/figma">Linkedin ↗</a>
        </div>
        </div>
        
        </div>
    

  )
}

export default Sidebar