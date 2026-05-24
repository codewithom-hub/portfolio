import { useState } from "react";

import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projectData = [
  {
    title: "MERN Blog App",

    desc: "Full stack blog platform with authentication and CRUD operations.",

    tech: ["React", "Node", "MongoDB"],

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",

    github: "#",

    live: "#",
  },

  {
    title: "Portfolio Website",

    desc: "Responsive portfolio built using React and Tailwind CSS.",

    tech: ["React", "Tailwind"],

    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",

    github: "#",

    live: "#",
  },

  {
    title: "Chat Application",

    desc: "Realtime chat application using Socket.io.",

    tech: ["React", "Express", "Socket.io"],

    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c",

    github: "#",

    live: "#",
  },
];

const certificateData = [
  {
    title: "Frontend Development",

    issuer: "Coursera",

    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },

  {
    title: "React Certification",

    issuer: "Udemy",

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <section id="projects" className="min-h-screen bg-[#d9d9d9] px-8 md:px-20 md:py-16 lg:px-20 lg:py-16 overflow-hidden">

      {/* TAB BUTTONS */}
      <div className="flex justify-center mb-8 md:mb-20 lg:mb-20 ">

        <div className="bg-[#e8e8e8] rounded-full p-3 flex md:gap-5 lg:gap-5 shadow-sm">

          <button
            onClick={() => setActiveTab("projects")}
            className={`px-10 py-4 rounded-full text-lg md:text-2xl lg:text font-bold transition
              
              ${
                activeTab === "projects"
                  ? "bg-white shadow-md"
                  : "bg-transparent"
              }
            `}
          >
            Projects
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-10 py-4 rounded-full text-lg md:text-2xl lg:text font-bold transition
              
              ${
                activeTab === "certificates"
                  ? "bg-white shadow-md"
                  : "bg-transparent"
              }
            `}
          >
            Certificates
          </button>
        </div>
      </div>

      {/* PROJECTS */}
      {activeTab === "projects" && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-col-2 gap-10">

          {projectData.map((project, index) => (
            <div
              key={index}
              className="bg-[#ececec] rounded-[40px] overflow-hidden shadow-sm hover:shadow-lg transition-transform ease-in-out"
            >

              {/* IMAGE */}
              <img
                src={project.image}
                alt={project.title}
                className="h-60 md:h-72 lg:h-72 w-full object-cover"
              />

              {/* CONTENT */}
              <div className="p-8 space-y-5">

                <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold">
                  {project.title}
                </h2>

                <p className="text-gray-700 text-lg leading-relaxed">
                  {project.desc}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3">

                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="bg-gray-300 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-5 pt-4">

                  <a
                    href={project.github}
                    className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl"
                  >
                    <FaGithub />
                    <span className="hidden lg:block">GitHub</span>
                  </a>

                  <a
                    href={project.live}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl"
                  >
                    <FaExternalLinkAlt />
                    <span className="hidden lg:block">Live</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CERTIFICATES */}
      {activeTab === "certificates" && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-col-2 gap-10">

          {certificateData.map((cert, index) => (
            <div
              key={index}
              className="bg-[#ececec] rounded-[40px] overflow-hidden shadow-sm hover:shadow-lg transition-transform ease-in-out"
            >

              <img
                src={cert.image}
                alt={cert.title}
                className="h-80 w-full object-cover"
              />

              <div className="p-8">

                <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold">
                  {cert.title}
                </h2>

                <p className="text-gray-600 text-lg">
                  Issued by {cert.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;