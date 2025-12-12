import React from 'react'
import Sidebar from '../components/Sidebar'
import ExperienceSection from '../components/ExperienceSection'
import SkillsSection from '../components/SkillsSection'
import EducationSection from '../components/EducationSection'
import RecommendationsSection from '../components/RecommendationsSection'
import BackButton from '../components/BackButton'



const Home = () => {
  return (
    <div className="md:flex min-h-screen bg-black">
        <Sidebar/>

        <BackButton/>

        

       

        <div className="flex-1 ">
           
            <ExperienceSection/>
            <SkillsSection/>
            <EducationSection/>
            <RecommendationsSection/>
        </div>
        
        
    </div>
  )
}

export default Home