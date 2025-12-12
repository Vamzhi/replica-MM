import React from "react";

const RecommendationsSection = () => {
  return (
    <section className="w-full font-grotesk md:w-[1075px] pl-6  md:pl-12 ">

      <div className="flex flex-col md:flex-row justify-between gap-12 mb-14">

        
        <div className="md:w-[48%] w-full">
          <h2 className="text-[12px] font-bold mb-6 ">Recommendations:</h2>

          <p className="text-[16px] text-white leading-relaxed">
            “Alexandra brings sunshine to creative teams. Her optimism,
            problem-solving, and clear communication drive success.”
          </p>
          <p className="text-gray-400 mt-2 mb-6">
            Client, Driftwell
          </p>

          <p className="text-[16px] text-white leading-relaxed">
            “Alexandra is hungry to tackle new challenges. She's delightful with
            clients and can diffuse a tense room with her laugh.”
          </p>
          <p className="text-gray-400 mt-2">
            Creative Director, Creative Agency XYZ
          </p>
        </div>

     
        <div className="md:w-[48%] w-full">
          <h2 className="text-[12px] font-bold mb-6">Certifications:</h2>

          <p className="text-[16px] text-white leading-relaxed">
            Safe Sets International - COVID-19 Level Production Safety, 2020
          </p>
        </div>
        

      </div>
      <hr className="border-neutral-700 mb-15" />

      <div><a className="text-xl  font-bold" href="/about">Contact Me</a></div>
      

      

    </section>
  );
};

export default RecommendationsSection;
