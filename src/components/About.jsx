function About() {
  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center px-4 py-12">

     
      <div className="max-w-4xl w-full bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 border border-blue-500/30 rounded-2xl shadow-2xl p-8 md:p-12">

     
        <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-400 mb-8">
          About Me
        </h1>

       
        <div className="text-gray-300 text-lg leading-8 space-y-6">

          <p>
            Hello! I'm <span className="text-white font-semibold">Anil Kumar Reddy</span>, 
            a passionate Computer Science student with a strong interest in building 
            modern and user-friendly web applications.
          </p>

          <p>
            I specialize in frontend development and enjoy creating responsive 
            and interactive websites using <span className="text-blue-400">React</span>, 
            <span className="text-blue-400"> JavaScript</span>, and 
            <span className="text-blue-400"> Tailwind CSS</span>.
          </p>

          <p>
            I am a quick learner who believes in continuous improvement and 
            loves turning ideas into real-world applications.
          </p>

          <p>
            My goal is to become a professional software developer and contribute 
            to impactful and user-focused projects.
          </p>

        </div>

       
        <div className="mt-10 flex flex-wrap gap-4 justify-center">

          <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg">
            React
          </span>

          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg">
            JavaScript
          </span>

          <span className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-lg">
            Tailwind CSS
          </span>

          <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-lg">
            UI Design
          </span>

        </div>

      </div>
    </div>
  );
}

export default About;