import React from "react";

const RecommendationsSection = () => {
  return (
    <section className="w-full font-schibsted md:w-268.75 pl-6 mt-4  md:pl-12 ">

      <div className="flex flex-col md:flex-row justify-between gap-12 mb-14">

        
        <div className="md:w-[48%] w-full">
          <h2 className="text-[12px] font-bold mb-10 ">Recommendations:</h2>

          <p className="text-[16px] text-white leading-tight">
            “Alexandra brings sunshine to creative teams. Her optimism,
            problem-solving, and clear communication drive success.”
          </p>
          <p className="text-[#ababab] mb-6">
            Client, Driftwell
          </p>

          <p className="text-[16px] text-white leading-tight">
            “Alexandra is hungry to tackle new challenges. She's delightful with
            clients and can diffuse a tense room with her laugh.”
          </p>
          <p className="text-[#ababab] ">
            Creative Director, Creative Agency XYZ
          </p>
        </div>

     
        <div className="md:w-[48%] w-full">
          <h2 className="text-[12px] font-bold mb-10">Certifications:</h2>

          <p className="text-[16px] text-white leading-tight">
            Safe Sets International - COVID-19 Level Production Safety, 2020
          </p>
        </div>
        

      </div>
      <hr className="border-[#383838] mt-22 mb-15" />

      <div className="mt-50 pt-36 pb-6"><a className="text-[25px] font-semibold" href="mailto:hello@figma.com">Contact me</a></div>
      

      

    </section>
  );
};

export default RecommendationsSection;
