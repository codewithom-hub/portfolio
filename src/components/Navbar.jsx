import {
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import {
  MdEmail,
  MdLightMode,
  MdMusicNote,
} from "react-icons/md";

import { FaLocationDot } from "react-icons/fa6";

import { IoPersonCircleOutline } from "react-icons/io5";

const Hero = () => {
  return (
    <section id="home" className=" min-h-screen bg-[#d9d9d9] px-10 py-6">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between">

        <MdLightMode className="text-2xl md:text-4xl lg:text-4xl cursor-pointer" />

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
          {"<CodeWM />"}
        </h1>

        <MdMusicNote className="text-2xl md:text-4xl lg:text-4xl cursor-pointer" />
      </nav>

      {/* HERO CONTENT */}
      <div className="grid grid-cols-2 mt-20 items-center">

        {/* LEFT */}
        <div className="grid md:grid-cols-1 lg:grid-cols-1 space-y-8 pt-20 md:pt-0 lg:pt-0">

          <div className="space-y-6">

            <h2 className="text-5xl font-bold">
              Hi I’m MERN Dev,
            </h2>

            <p className="text-3xl font-semibold leading-relaxed max-w-xl ">
              Currently building projects to improve skills and understanding of web development.
            </p>
          </div>

          {/* LOCATION */}
          <div className="flex items-center gap-5 text-2xl">

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span>Available</span>
            </div>

            <div className="flex items-center gap-2">
              <FaLocationDot />
              <span>India</span>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-5">

            <button className="bg-gray-600 text-white px-8 py-3 text-2xl font-bold rounded shadow-md hover:scale-105 transition">
              Contact
            </button>

            <button className="bg-blue-700 text-white px-8 py-3 text-2xl font-bold rounded shadow-md hover:scale-105 transition">
              Resume
            </button>

          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:flex flex-col items-center justify-center ">

          <IoPersonCircleOutline className="text-[500px]" />

          {/* SOCIALS */}
          <div className="flex gap-10 text-5xl mt-5">

            <FaLinkedin className="text-blue-600 cursor-pointer hover:scale-110 transition" />

            <FaGithub className="cursor-pointer hover:scale-110 transition" />

            <MdEmail className="text-red-500 cursor-pointer hover:scale-110 transition" />

          </div>
        </div>
      </div>
    </section>
  );
};

// const Hero = () => {
//   return(
//     <section id="home" className="relative h-dvh">

//       {/* Navbar */}
//       <nav className="flex justify-between items-center">
//         <MdLightMode className="text-3xl cursor-pointer" />
//         <h1 className="font-bold">
//           {"<CodeWM />"}
//         </h1>
//         <MdMusicNote className="text-3xl cursor-pointer" />
//       </nav>

//       {/* Hero */}
//       <div className="grid grid-cols-2 items-center mt-20">
        
//         {/* Left */}
//         <div className="space-y-7">

//           <div className="space-y-5">
//             <h2>Hi I’m MERN Dev,</h2>
//             <p>Currently building projects to improve skills and understanding of web development.</p>
//           </div>

//           {/* Icons */}
//           <div className="flex items-center gap-3">

//             <div className="flex item-center gap-2">
//               <div className="w-4 h-4 bg-green-500 rounded-full"></div>
//               <span>Available</span>
//             </div>

//             <div className="flex items-center gap-2">
//               <FaLocationDot />
//               <span>Mumbai</span>
//             </div>

//           </div>

//           {/* Contact Btns */}
//            <div className="flex gap-5">

//             <button className="bg-gray-600 text-white px-8 py-3 text-2xl font-bold rounded shadow-md hover:scale-105 transition">
//               Contact
//             </button>

//             <button className="bg-blue-700 text-white px-8 py-3 text-2xl font-bold rounded shadow-md hover:scale-105 transition">
//               Resume
//             </button>

//           </div>
//         </div>

//         {/* Right */}
//       <div>
//         <div>
//           <div>
//             <h3>dbvfhb</h3>
//           </div>
//         </div>
//       </div>
//       </div>

//     </section>
//   )
// };

export default Hero;