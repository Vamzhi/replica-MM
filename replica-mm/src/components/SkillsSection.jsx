import React from "react";

const SkillsSection = () => {
  return (
    <section className="w-full font-schibsted md:w-268.75  pl-6 md:pl-12 mt-7">

     
      <h2 className="text-[12px] font-bold mb-8">Skills</h2>

      <div className="flex flex-col md:flex-row justify-between gap-12">

        
        <div className="md:w-[48%] w-full space-y-10">

         
          <div>
            <h3 className="text-[15px] text-gray-300 mb-4">Project Management</h3>

            <ul className="list-disc pl-5 space-y-1 font-medium font-schibsted  text-white text-[15px]">
              <li>Budget Management & Forecasting</li>
              <li>Timeline Development & Execution</li>
              <li>Vendor & Contract Negotiation</li>
              <li>On-Site Production Management</li>
            </ul>
          </div>

         
          <div>
            <h3 className="text-[15px] text-gray-300 mb-4">
              Communication & Collaboration
            </h3>

            <ul className="list-disc pl-5 space-y-1 font-medium font-schibsted  text-white text-[15px]">
              <li>Cross-Functional Team Leadership</li>
              <li>Client Relationship Management</li>
              <li>Stakeholder Communication</li>
            </ul>
          </div>
        </div>

      
        <div className="md:w-[48%] w-full">

          <h3 className="text-[15px] text-gray-300 mb-4">
            Strategic & Creative Oversight
          </h3>

          <ul className="list-disc pl-5 space-y-1 font-medium font-schibsted  text-white text-[15px]">
            <li>Creative Strategy Development</li>
            <li>Talent Relations & Management</li>
            <li>Creative Direction Oversight</li>
            <li>Brand Alignment</li>
          </ul>
          

        </div>
        

      </div>
      <hr className="border-[#383838] mt-20 " />

    </section>
  );
};

export default SkillsSection;
