import photo from "../assets/PP.jpeg";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">

      {/* LEFT SIDE */}
      <div className="flex flex-col items-center justify-center md:w-1/2 space-y-6 text-center">

        {/* Glow + Image */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-blue-500 blur-2xl opacity-30 animate-pulse"></div>

          <img
            src={photo}
            alt="profile"
            className="relative w-44 h-44 rounded-full object-cover border-2 border-white/20 shadow-xl transition duration-500 hover:scale-110 hover:shadow-blue-500/50"
          />
        </div>

        {/* Name */}
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Reddam Anil Kumar Reddy
        </h2>

        {/* Quotes */}
        <div className="space-y-3 max-w-md">
          <p className="text-gray-400 italic leading-relaxed border-l-4 border-blue-500 pl-4">
            "Self-motivated and driven to turn ideas into reality through code."
          </p>

          <p className="text-gray-500 italic leading-relaxed border-l-4 border-purple-500 pl-4">
            "Consistency and continuous learning are the keys to success."
          </p>
        </div>

      </div>

      {/* Divider */}
      <div className="hidden md:block h-64 w-[1px] bg-white/10 mx-10"></div>

      {/* RIGHT SIDE */}
      <div className="md:w-1/2 mt-10 md:mt-0 text-center md:text-left space-y-6 max-w-xl">

        {/* Role */}
        <p className="text-blue-400 text-xl tracking-wide font-medium">
          Frontend Developer
        </p>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed text-base">
          Passionate frontend developer focused on building responsive,
          user-friendly, and visually appealing web applications using
          modern technologies like React and Tailwind CSS.
        </p>

        {/* Extra Info */}
        <div className="text-gray-500 space-y-2 text-sm">
          <p>📍 Based in India</p>
          <p>💻 Skilled in HTML, CSS, JavaScript, React</p>
          <p>🚀 Interested in UI/UX and modern web design</p>
        </div>

      </div>

    </div>
  );
}