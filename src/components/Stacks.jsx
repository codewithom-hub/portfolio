import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiRedis,
  SiMongodb,
  SiPostman,
  SiMysql,
  SiGreensock,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const stackData = [
  {
    category: "FRONTEND",

    items: [
      {
        icon: <FaReact className="text-cyan-500" />,
        name: "React",
      },

      {
        icon: <SiJavascript className="text-yellow-400" />,
        name: "JavaScript",
      },

      {
        icon: <SiTailwindcss className="text-sky-400" />,
        name: "Tailwind",
      },

      {
        icon: <SiGreensock className="text-green-400" />,
        name: "GSAP",
      },
    ],
  },

  {
    category: "BACKEND",

    items: [
      {
        icon: <FaNodeJs className="text-green-600" />,
        name: "Node.js",
      },

      {
        icon: <SiExpress />,
        name: "Express.js",
      },

      {
        icon: <SiRedis className="text-red-500" />,
        name: "Redis",
      },
    ],
  },

  {
    category: "DATABASE",

    items: [
      {
        icon: <SiMysql className="text-blue-700" />,
        name: "MySQL",
      },

      {
        icon: <SiMongodb className="text-green-600" />,
        name: "MongoDB",
      },
    ],
  },

  {
    category: "TOOLS",

    items: [
      {
        icon: <VscVscode className="text-blue-500" />,
        name: "VS Code",
      },

      {
        icon: <SiPostman className="text-orange-500" />,
        name: "Postman",
      },

      {
        icon: <FaGitAlt className="text-red-500" />,
        name: "Git",
      },
    ],
  },
];

const Stack = () => {
  return (
    <section id="stack" className="min-h-screen bg-[#d9d9d9] px-20 py-16 overflow-hidden md:px-20 lg:px-20">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-14">
        Stack
      </h2>

      {/* STACK CONTENT */}
      <div className="space-y-22 md:px-40 lg:px-40">

        {stackData.map((section, index) => (
          <div
            key={index}
            className="grid grid-cols-1s"
          >

            {/* CATEGORY */}
            <h3 className="text-5xl md:text-6xl lg:text-6xl font-extrabold text-black/70">
              {section.category}
            </h3>

            {/* ITEMS */}
            <div className="flex flex-wrap gap-10 md:gap-15 lg:gap-15 pt-9">

              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 hover:scale-105 transition duration-300"
                >

                  <div className="text-4xl md:text-5xl lg:text-5xl">
                    {item.icon}
                  </div>

                  <span className="text-lg md:text-4xl lg:text-4xl font-medium">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;