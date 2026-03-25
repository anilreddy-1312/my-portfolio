import React from "react";

function Projects() {
  const projects = [
    {
      title: "Calculator App",
      description: "A simple calculator that performs basic arithmetic operations.",
      tech: ["React", "CSS"],
      github: "https://github.com/anilreddy-1312/calculator",
      live: "https://anilreddy-1312.github.io/calculator/"
    },
    {
      title: "Time Table Generator",
      description: "Automatically generates a timetable for students.",
      tech: ["React", "JavaScript"],
      github: "https://github.com/anilreddy-1312/timetable",
      live: "https://anilreddy-1312.github.io/timetable/"
    },
    
  ];

  const openProject = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        My Projects 🚀
      </h1>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 border border-white/20 flex flex-col justify-between"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {project.title}
            </h2>

            <p className="text-gray-300 mb-4 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => openProject(project.github)}
                className="flex-1 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-800 transition"
              >
                GitHub
              </button>

              <button
                onClick={() => openProject(project.live)}
                className="flex-1 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
              >
                Live Demo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;