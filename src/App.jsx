import Navbar from "./components/Navbar";
import Home from "./components/home";
import About from "./components/About";
import Skills from "./components/Skills"; 
import Acadamics from "./components/Acadamics"; // fixed spelling
import Projects from "./components/Projects";
import Contact from "./components/contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="max-h-screen bg-gray-900"> 
      <Navbar /> 
      <Home />
      <About />
     < Skills />
      <Projects /> 
      <Acadamics />
      <Contact />  
      <Footer /> 
    </div>
  );
}

export default App;