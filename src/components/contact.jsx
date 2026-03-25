import { FaUser, FaEnvelope, FaCommentDots, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";
import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open default mail client
    window.location.href = `mailto:reddamanilkumarreddy@gmail.com?subject=Message from ${name}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-400 mb-12">
        Get In Touch
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300">
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="relative">
              <input
                type="text"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="peer w-full p-4 rounded-xl bg-gray-900 text-white outline-none border-2 border-gray-700 focus:border-blue-500 transition"
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-4 text-gray-400 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-[-0.6rem] peer-focus:text-blue-400 peer-focus:text-sm transition-all"
              >
                Your Name
              </label>
              <FaUser className="absolute right-4 top-4 text-gray-400"/>
            </div>

            <div className="relative">
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full p-4 rounded-xl bg-gray-900 text-white outline-none border-2 border-gray-700 focus:border-blue-500 transition"
              />
              <label
                htmlFor="email"
                className="absolute left-4 top-4 text-gray-400 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-[-0.6rem] peer-focus:text-blue-400 peer-focus:text-sm transition-all"
              >
                Your Email
              </label>
              <FaEnvelope className="absolute right-4 top-4 text-gray-400"/>
            </div>

            <div className="relative">
              <textarea
                id="message"
                rows="5"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="peer w-full p-4 rounded-xl bg-gray-900 text-white outline-none border-2 border-gray-700 focus:border-blue-500 transition resize-none"
              ></textarea>
              <label
                htmlFor="message"
                className="absolute left-4 top-4 text-gray-400 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-[-0.6rem] peer-focus:text-blue-400 peer-focus:text-sm transition-all"
              >
                Your Message
              </label>
              <FaCommentDots className="absolute right-4 top-4 text-gray-400"/>
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-purple-500 py-4 rounded-xl font-semibold text-white hover:from-purple-500 hover:to-blue-500 transform hover:scale-105 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center gap-6 text-gray-400">
          <h2 className="text-2xl font-bold text-white mb-4">Contact Info</h2>
          <p><FaEnvelope className="inline mr-2 text-blue-400"/> reddamanilkumarreddy@gmail.com</p>
          <p><FaPhone className="inline mr-2 text-blue-400"/> +91 8639474129</p>
          <p><FaLinkedin className="inline mr-2 text-blue-400"/> www.linkedin.com/in/reddamanilkumarreddy</p>
          <p><FaGithub className="inline mr-2 text-blue-400"/> github.com/anilreddy-1312</p>

          <div className="mt-6 flex gap-4">
            <a href="https://linkedin.com/in/reddamanilkumarreddy" target="_blank" className="text-blue-500 hover:text-blue-400 transition text-2xl"><FaLinkedin/></a>
            <a href="https://github.com/anilreddy-1312" target="_blank" className="text-gray-400 hover:text-white transition text-2xl"><FaGithub/></a>
            <a href="tel:+918639474129" className="text-green-500 hover:text-green-400 transition text-2xl"><FaPhone/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;