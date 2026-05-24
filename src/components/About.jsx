import {
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import {
  MdDesignServices,
  MdOutlineWeb,
} from "react-icons/md";

import { FaReact } from "react-icons/fa";

import { SiWordpress } from "react-icons/si";

const skills = [
  {
    icon: <MdDesignServices />,
    title: "Interface & Design",
    desc: "UI, UX and branding",
  },

  {
    icon: <MdOutlineWeb />,
    title: "HTML & CSS",
    desc: "Responsive websites",
  },

  {
    icon: <FaReact />,
    title: "React.js",
    desc: "Frontend with React",
  },

  {
    icon: <SiWordpress />,
    title: "WordPress",
    desc: "CMS development",
  },
];

const infoCards = [
  {
    title: "I've had experiences with",
    items: [
      "Firebase",
      "MySQL",
      "Git & GitHub",
      "PHP",
      "Figma",
      "CSS preprocessors",
      "Python",
    ],
  },

  {
    title: "I have years of experience with",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "UI Design",
      "Responsive Design",
    ],
  },

  {
    title: "I work and study about",
    items: [
      "React.js",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "MongoDB",
      "Express.js",
      "User Experience",
    ],
  },
];

const About = () => {
  return (
    <section id="about" className="min-h-screen bg-[#d9d9d9] px-15 md:px-20 lg:px-20 py-10 overflow-hidden">

      {/* TITLE */}
      <div className="mb-16">

        <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold">
          About me
        </h2>

        <div className="w-24 h-1 bg-black mt-2"></div>
      </div>

      {/* PROFILE SECTION */}
      <div className="mb-8 grid justify-items-center lg:flex gap-10">

        {/* IMAGE */}
        <div className="w-52 h-52 shrink-0 rounded-full overflow-hidden bg-gray-300 flex items-center justify-center">

          <img
            src="https://i.pravatar.cc/300"
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* INFO */}
        <div className="max-w-3xl space-y-6">

          <h3 className="text-4xl font-semibold text-center lg:text-start">
            OM JADHAV
          </h3>

          <p className="text-gray-700 text-lg leading-relaxed">
            I am a MERN stack developer focused on building
            modern and responsive web applications. I enjoy
            learning frontend design, backend systems, and
            improving user experiences through clean UI and
            practical development.
          </p>

          {/* SOCIAL LINKS */}
          <div className="flex gap-8 text-lg font-medium justify-center md:items-start lg:items-start">
            <button className="hover:text-purple-600 transition">
              GitHub
            </button>

            <button className="hover:text-red-600 transition">
              Email
            </button>
          </div>
        </div>
      </div>

      {/* SMALL CARDS */}
      <div className="grid grid-cols-2 gap-6 mb-10 md:mb-16 lg:mb-16 mt-1 lg:grid-cols-4">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white rounded-xl px-5 py-7 shadow-sm gap-4 lg:flex"
          >

            <div className="flex text-2xl lg:text-4xl justify-center pb-3 md:pb-0 md:items-start lg:pb-0 lg:items-start">
              {skill.icon}
            </div>

            <div>
              <h4 className="font-bold text-1xl lg:text-lg">
                {skill.title}
              </h4>

              <p className="hidden text-gray-500 text-sm md:block lg:block">
                {skill.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* BIG INFO CARDS */}
      <div className="grid grid-cols-1 gap-5 md:gap-8 lg:gap-8 md:grid-cols-3 lg:grid-col-3">

        {infoCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-4 md:p-8 lg:p-8 shadow-sm"
          >

            <div className="border-l-4 border-black pl-4">

              <h3 className="font-bold text-lg md:text-2xl lg:text-2xl mb-5">
                {card.title}
              </h3>

              <ul className="space-y-1 text-gray-700 ">

                {card.items.map((item, i) => (
                  <li key={i}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;