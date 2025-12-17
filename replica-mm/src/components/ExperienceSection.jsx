import React from 'react'

const ExperienceSection = () => {
  return (
   <section className="w-full  md:w-268.75  pl-6 md:pl-12">

    
    <hr className="border-[#383838] md:mt-61 mt-10" />

    <h2 className="my-7 pb-2 text-[12px] font-bold font-schibsted">Experience</h2>
    <hr className="border-[#383838] md:w-252.5 " />


    
    <div className="flex md:flex-row flex-col font-schibsted justify-between mb-14 gap-6">

      
        <div>
            <h3 className="text-[15px] pt-4 font-semibold">Senior Producer</h3>
            <p className="text-[#ababab] hover:text-[#515151] cursor-pointer pt-3 text-[16px]">
              Creative Agency XYZ ↗
            </p>
            <p className="text-[#ababab] w-52">
              June 2022 - Present Remote & New York, NY
            </p>
        </div>

       
        <ul className="list-disc md:w-[49%] w-full mt-5 font-geist font-[445] text-[16px] space-y-2  md:pl-0">
          <li>Seamlessly facilitate diverse creative experiences: from immersive installations to cinematic narratives. A catalyst for collaboration across all mediums.</li>
          <li>Clients include: Lunethra, Driftwell, Clyra, Forgekind and more.</li>
        </ul>

    </div>

    <hr className="border-[#383838]" />


    
    <div className="flex md:flex-row flex-col font-schibsted justify-between mb-14 gap-6">

        <div>
            <h3 className="text-[16px] pt-4 font-semibold">Senior Producer</h3>
            <p className="text-[#ababab] hover:text-[#515151] cursor-pointer pt-3 text-[16px]">
              Pixel Studios ↗
            </p>
            <p className="text-[#ababab] w-55">
              December 2021 - June 2022 New York, NY
            </p>
        </div>

        <ul className="list-disc md:w-[49%] w-full mt-5 font-[445] text-[16px] font-geist space-y-2 pr-2 md:pl-0">
          <li>Orchestrated the creation of integrated video, motion, and photo content for multi-platform marketing campaigns, ensuring seamless execution and brand alignment.</li>
          <li>Directed all phases of production operations (pre-production, production, post-production), meticulously managing budgets, contracts, and legal requirements to deliver projects on time and within quality standards.</li>
          <li>Strategically developed and managed production schedules, creative strategies, and talent relations, optimizing resources to deliver high-quality content within budget parameters.</li>
          <li>Clients include: Nestive, Zentrox, Pollenate, Vireo and more.</li>
        </ul>

    </div>

    <hr className="border-[#383838]" />


   
    <div className="flex md:flex-row flex-col justify-between mb-14 pb-5 gap-6">

        <div>
            <h3 className="text-medium pt-4 font-schibsted font-semibold">Content Producer</h3>
            <p className="text-[#ababab] font-schibsted hover:text-[#515151] cursor-pointer pt-3 text-[16px]">
              Creative Hub Studio ↗
            </p>
            <p className="text-[#ababab] font-schibsted w-55">
              October 2016 - March 2018 Los Angeles, CA
            </p>
        </div>

        <ul className="list-disc md:w-[49%] w-full  mt-5 font-geist font-[445] text-[16px]  space-y-2  md:pl-0">
          <li>Facilitated clear and efficient communication across cross-functional teams (Marketing, Brand, Creative, IT, QA), ensuring seamless collaboration and project alignment.</li>
          <li>Proactively identified and integrated industry trends, emerging technologies, and cultural insights to enhance creative output and maintain brand relevance.</li>
          <li>Clients include: Lunethra, Forgekind and more.</li>
        </ul>

    </div>

    <hr className="border-[#383838]" />

   </section>
  )
}

export default ExperienceSection
