import Navbar from "./components/navBar/navbar.jsx"
import Intro from './components/intro/intro.jsx';
import Skills from "./components/skills/skills.jsx";
import Work from "./components/my-works/work.jsx";
import Contact from "./components/contacts/contact.jsx";
import Footer from "./components/footer/footer.jsx"

function App() {

  return (
    <>
      <Navbar/>
      <Intro/>
      <Skills/>
      <Work/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
