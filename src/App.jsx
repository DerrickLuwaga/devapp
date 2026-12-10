import React, {useState} from 'react';
import Navbar from './components/Navbar';
import Hero from "./components/Hero.jsx";
import TrustedBy from "./components/TrustedBy.jsx";
import Services from "./components/Services.jsx";
import OurWork from "./components/OurWork.jsx";
import Team from "./components/Team.jsx";

const App = () => {

    const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');

  return (
      <div className='dark:bg-black relative'>
      <Navbar theme = {theme } setTheme = {setTheme} />
          <Hero/>
          <TrustedBy/>
      <Services/>
          <OurWork/>
          <Team/>
      </div>
  )
}

 export default App