import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import logo from "../assets/logo.png"; // Replace with your actual logo path

function Navbar() {
  const socials = [
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/reddamanilkumarreddy",
      color: "hover:text-blue-400",
      label: "LinkedIn"
    },
    {
      icon: <FaGithub />,
      link: "https://github.com/anilreddy-1312",
      color: "hover:text-gray-300",
      label: "GitHub"
    },
    {
      icon: <FaEnvelope />,
      link: "mailto:reddamanilkumarreddy@gmail.com",
      color: "hover:text-red-400",
      label: "Email"
    }
  ];

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 fixed w-full top-0 z-50 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover" />
          <h1 className="text-xl font-bold hidden sm:block">MyPortfolio</h1>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-5 text-xl">
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noreferrer"
              className={`transition transform hover:scale-110 ${social.color}`}
              title={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;