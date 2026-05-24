import {
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#d9d9d9] pt-8 overflow-hidden">

      {/* TOP BORDER */}
      <div className="border-t-4 border-black"></div>

      {/* MAIN FOOTER */}
      <div
        className="
          px-6
          md:px-12
          lg:px-20
          py-16
          grid
          grid-cols-1
          md:grid-cols-1
          lg:grid-cols-2
          gap-15
        "
      >

        {/* SOCIALS */}
        <div
          className="
            flex
            items-center
            justify-center
            md:justify-start
            gap-8
            text-4xl
            md:text-5xl
            md:px-60
            lg:px-60
          "
        >

          <a
            href="#"
            className="hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="#"
            className="hover:scale-110 transition"
          >
            <MdEmail className="text-5xl"/>
          </a>

          <a
            href="#"
            className="hover:scale-110 transition"
          >
            <FaGithub />
          </a>
        </div>

        {/* NAV LINKS */}
        {/* <div>

          <ul
            className="
              space-y-4
              text-2xl
              md:text-3xl
              text-center
              md:text-left
            "
          >

            <li className="list-disc">
              <a href="#home">
                Home
              </a>
            </li>

            <li className="list-disc">
              <a href="#about">
                About
              </a>
            </li>

            <li className="list-disc">
              <a href="#stack">
                Stack
              </a>
            </li>

            <li className="list-disc">
              <a href="#projects">
                Projects
              </a>
            </li>

            <li className="list-disc">
              <a href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div> */}

        {/* CONTACT */}
        <div className="md:px-43 lg:px-43">

          <h3
            className="
              text-2xl
              md:text-3xl
              font-bold
              mb-5
              text-center
              md:text-left
            "
          >
            Contact
          </h3>

          <div
            className="
              space-y-3
              text-lg
              md:text-2xl
              text-black/80
              text-center
              md:text-left
              wrap-break-words
            "
          >

            <p>
              omjadhavcodes@gmail.com
            </p>

            <p>
              linkedin.com/in/om-jadhav
            </p>

            <p>
              github.com/codewm-hub
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="px-4 md:px-10">

        <div
          className="
            bg-[#ececec]
            rounded-t-[40px]
            py-5
            text-center
            text-lg
            md:text-2xl
            shadow-inner
          "
        >

          Build by{" "}

          <span className="font-semibold">
            Om Jadhav
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;