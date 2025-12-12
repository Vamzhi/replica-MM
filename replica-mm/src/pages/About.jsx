import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import logo1 from "../assets/1.png";
import logo2 from "../assets/2.png";
import logo3 from "../assets/3.png";
import logo4 from "../assets/4.png";
import logo5 from "../assets/5.png";
import logo6 from "../assets/6.png";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen text-white font-grotesk">

      
      <div className="w-full md:w-[340px] shrink-0 md:sticky md:top-0 md:h-screen">
        <Sidebar />
      </div>

      <div className="flex-1 pt-6 pr-6 md:pr-12 pl-6 md:pl-[100px]">

       
        <div className="flex justify-end mb-6 md:mb-10">
          <Link
            to="/"
            className="text-gray-200 font-semibold hover:text-white text-[20px] md:text-[24px]"
          >
            Back
          </Link>
        </div>

        <hr className="border-neutral-700 md:mt-[185px] mb-10" />

        
        <h2 className="text-[12px] font-bold my-7">About Me</h2>

        
        <div
          className="
            space-y-6 md:space-y-8 
            text-[18px] md:text-[24px] 
            leading-relaxed 
            text-gray-200 
            max-w-full md:max-w-[700px]
          "
        >
          <p>
            Here's the deal. I'm Alexandra, and honestly? I think being a
            producer is kinda like being a really organized friend who also
            happens to be a ninja at making cool stuff happen. My philosophy?
            Keep it smooth, keep it fun, and keep everyone feeling heard. I love
            making space for creativity to flow—when you actually look forward
            to Monday mornings.
          </p>

          <p>
            I'm a big believer in talking things out, even if it's just to vent
            about that one font that's driving us all crazy. I'm also the one
            who'll order the emergency pizza when we're pulling a late one, and
            probably bring my dog, Biscuit, to the office for morale.
            More than anything, I love seeing a team click, ideas bouncing, and
            projects coming to life. It's not just about the finished product,
            it's about the laughs and the connections we make along the way.
          </p>

          <p>
            I want to make awesome stuff with awesome people, and maybe sneak in
            a few dog cuddles while we're at it.
          </p>
        </div>

        <hr className="border-neutral-700 mt-16" />

        
        <div className="mt-6">
          <h2 className="text-[12px] font-bold mb-8">Client List</h2>

          <div className="w-[80%] flex flex-wrap items-center gap-10 md:gap-20 text-gray-300">
            <img src={logo1} className="h-5" alt="logo1" />
            <img src={logo2} className="h-12" alt="logo2" />
            <img src={logo3} className="h-6" alt="logo3" />
            <img src={logo4} className="h-5" alt="logo4" />
            <img src={logo5} className="h-12" alt="logo5" />
            <img src={logo6} className="h-11" alt="logo6" />
          </div>

          <hr className="border-neutral-700 mt-14 mb-20" />
        </div>

       
        <div>
          <a className="text-xl font-bold  hover:text-gray-300" href="/contact">
            Contact Me
          </a>
        </div>

      </div>
    </div>
  );
};

export default About;
