import NavBar from "./navbar.jsx";
import Hero from "./hero.jsx";
import Projects from "./projects.jsx";
import About from "./about.jsx";
import Music from "./music.jsx";
import Contact from "./contact.jsx";
import Reveal from "./comps/Reveal.jsx";
import SmoothScroll from "./comps/SmoothScroll.jsx";
import Preloader from "./comps/Preloader.jsx";
// import Player  from "./Music_player.jsx"

export default function App() {
  return (
    <>
      <Preloader />
      <SmoothScroll>
        <NavBar />
        <Hero />
        <Projects />
        <Reveal y={22} duration={0.6}>
          <About />
        </Reveal>
        <Reveal y={22} duration={0.6}>
          <Music />
        </Reveal>
        <Reveal y={22} duration={0.6}>
          <Contact />
        </Reveal>
        {/* <Player/> */}
      </SmoothScroll>
    </>
  );
}
