// import Navbar from "./components/Navbar"
// import Hero from "./components/Hero"
// import About from "./components/About"
// import Stack from "./components/Stacks"
// import Projects from "./components/Projects"
// import Contact from "./components/Contact"
// import "./css/App.css"

// function App() {

//   return (
//     <>
//       <Navbar />
//       <About />
//       {/* <Stack /> */}
//       {/* <Projects />
//       <Contact /> */}
//     </>
//   );
// }
// export default App


import Navbar from "./components/Navbar"
import About from "./components/About";
import Stack from "./components/Stacks";
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <About />
      <Stack />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;