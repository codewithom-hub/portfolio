import { useState } from "react";

import { IoSend } from "react-icons/io5";

const Contact = () => {

  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setFormData({
      email: "",
      message: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message Sent");
  };

  return (
    <section className="min-h-screen bg-[#d9d9d9] px-10 md:px-20 md:py-16 lg:px-20 lg:py-16 flex items-center justify-center overflow-hidden">

      <div className="w-full max-w-5xl">

        {/* TOP BUTTON */}
        <div className="flex justify-center mb-14">

          <div className="border-2 border-blue-500 rounded-full px-12 py-5">

            <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold">
              Contact Me
            </h2>
          </div>
        </div>

        {/* CONTACT CARD */}
        <div className="bg-[#ececec] rounded-[40px] p-10 md:p-14 lg:p-14 shadow-sm">

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* EMAIL */}
            <div>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                className="
                  w-full
                  bg-gray-300
                  rounded-full
                  px-8
                  py-6
                  text-lg
                  md:text-2xl
                  lg:text-2xl
                  outline-none
                  focus:ring-2
                  md:focus:ring-4
                  lg:focus:ring-4
                  focus:ring-blue-400
                "
                required
              />
            </div>

            {/* MESSAGE */}
            <div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                rows="8"
                className="
                  w-full
                  bg-gray-300
                  rounded-[30px]
                  px-8
                  py-6
                  text-lg
                  md:text-2xl
                  lg:text-2xl
                  outline-none
                  resize-none
                  focus:ring-2
                  md:focus:ring-4
                  lg:focus:ring-4
                  focus:ring-blue-400
                "
                required
              ></textarea>
            </div>

            {/* BUTTONS */}
            <div className="flex items-center justify-between">

              {/* CLEAR */}
              <button
                type="button"
                onClick={clearForm}
                className="
                  bg-gray-400
                  text-black
                  px-6
                  md:px-10
                  py-3
                  md:py-4
                  rounded-full
                  text-lg
                  md:text-xl
                  font-semibold
                  hover:bg-gray-500
                  transition
                "
              >
                Clear
              </button>

              {/* SEND */}
              <button
                type="submit"
                className="
                  flex
                  items-center
                  gap-3
                  bg-blue-600
                  text-white
                   px-6
                  md:px-10
                  py-3
                  md:py-4
                  rounded-full
                  text-lg
                  md:text-xl
                  font-semibold
                  hover:bg-blue-700
                  transition
                "
              >

                <IoSend className="hidden lg:block" />

                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;