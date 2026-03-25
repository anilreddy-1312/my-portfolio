import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center">

      {/* Title */}
      <h2 className="text-xl font-bold mb-4">
        Thank you for visiting my portfolio <br />
        Feel free to connect with me on social media...!
      </h2>

      {/* Links */}
      <div className="flex justify-center gap-6 mb-4 text-gray-300">
        <a href="#home" className="hover:text-blue-400">Home</a>
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-4 text-xl mb-4">
        <a href="mailto:yourmail@gmail.com" className="hover:text-blue-400">
          <FaEnvelope />
        </a>

        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">
          <FaLinkedin />
        </a>

        <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">
          <FaGithub />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} Anil Kumar Reddy
      </p>

    </footer>
  );
}

export default Footer;