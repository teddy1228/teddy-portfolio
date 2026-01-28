import { Home } from "@/sections/Home";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Navbar } from "@/layout/Navbar";
import { Hobbies } from "@/sections/Hobbies";




function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Hobbies />
        <Contact />
      </main>
    </div>
  );
}

export default App;
