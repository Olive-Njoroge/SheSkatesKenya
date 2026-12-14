
import { useState } from "react";

import Home from "./pages/home";
import About from "./pages/about";
import Purpose from "./pages/purpose";
import Programs from "./pages/programs";
import Impact from "./pages/impact";
import Community from "./pages/community";
import Partners from "./pages/partners";
import GetInvolved from "./pages/getinvolved";
import Contact from "./pages/contact";
import Albums from "./pages/albums";

import Navbar from "./components/navbar";

function App() {
  const [showAlbums, setShowAlbums] = useState(false);

  // Show the separate albums page
  if (showAlbums) {
    return (
      <Albums onBack={() => setShowAlbums(false)} />
    );
  }

  // Show the main website
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Purpose />
        <Programs />
        <Impact />
        <Community
          onExploreAlbums={() => setShowAlbums(true)}
        />
        <Partners />
        <GetInvolved />
        <Contact />
      </main>
    </>
  );
}

export default App;
