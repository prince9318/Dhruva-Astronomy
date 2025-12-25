import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Events from "./pages/Events.jsx";
import About from "./pages/About.jsx";
import Podcast from "./pages/Podcast.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";

function App() {
  return (
    <div className="min-h-full text-white bg-[#0a0e1a] bg-[url('/bg-stars.jpg')] bg-cover bg-fixed">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/podcast" element={<Podcast />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
