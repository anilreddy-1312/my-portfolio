export default function Academics() {
  const education = [
    {
      title: "B.Tech (Computer Science)",
      institute: "Sandip University, Nashik",
      year: "2024 - 2028",
      
    },
    {
      title: "Intermediate (MPC)",
      institute: "Narayana Junior College",
      year: "2022 - 2024",
      score: "Percentage: 95.2%",
    },
    {
      title: "SSC",
      institute: "Target E.M High School",
      year: "2022",
      score: "GPA: 88.6",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-16">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-12">
        Academics
      </h2>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto space-y-8 relative border-l-2 border-gray-700 pl-6">

        {education.map((item, index) => (
          <div key={index} className="relative">
            
            {/* Circle */}
            <div className="absolute -left-3 top-2 w-6 h-6 bg-blue-500 rounded-full border-4 border-gray-900"></div>

            {/* Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300">
              
              <h3 className="text-xl font-semibold text-blue-400">
                {item.title}
              </h3>

              <p className="text-gray-300 mt-1">
                {item.institute}
              </p>

              <div className="flex justify-between mt-2 text-sm text-gray-400">
                <span>{item.year}</span>
                <span>{item.score}</span>
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}