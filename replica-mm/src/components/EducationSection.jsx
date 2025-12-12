import React from "react";

const EducationSection = () => {
  return (
    <section className="w-full font-grotesk md:w-[1075px] pl-6 md:pl-12 mt-7">

    
      <h2 className="text-[12px] font-bold mb-8">Education</h2>

      
      <div className="flex flex-col md:flex-row justify-between gap-10 mb-14">

       
        <div className="md:w-[48%] w-full">
          <p className="text-[16px] font-semibold">
            University of California, Los Angeles (UCLA)
          </p>
          <hr className="border-neutral-700 mt-26" />
        </div>

      
        <div className="md:w-[48%] w-full">
          <p className="text-[16px] font-semibold">
            Bachelor of Fine Arts in Graphic Design
          </p>
          <p className="text-gray-400 text-[16px] ">
            Minor: Studio Photography
          </p>
          <hr className="border-neutral-700 mt-20" />
        </div>
        

      </div>
      

     
      

    </section>
  );
};

export default EducationSection;
