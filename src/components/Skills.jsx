import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGithub } from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "HTML", desc: "Structure of web pages", icon: <FaHtml5 className="text-orange-500"/> },
    { name: "CSS", desc: "Styling and layouts", icon: <FaCss3Alt className="text-blue-500"/> },
    { name: "JavaScript", desc: "Interactive web functionality", icon: <FaJs className="text-yellow-400"/> },
    { name: "React", desc: "Frontend library", icon: <FaReact className="text-blue-400"/> },
    { name: "Python", desc: "Programming & problem solving", icon: <FaPython className="text-green-500"/> },
    { name: "Git & GitHub", desc: "Version control", icon: <FaGithub className="text-gray-400"/> },
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 py-12">
      
   
      <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-400 mb-12">
        My Skills
      </h1>

     
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800 p-8 rounded-2xl text-center shadow-xl transform hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-300 cursor-pointer"
          >
            <div className="text-5xl mb-4">{skill.icon}</div>
            <h2 className="text-2xl font-bold mb-2">{skill.name}</h2>
            <p className="text-gray-300">{skill.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;