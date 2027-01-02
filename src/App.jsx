
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function Home() {
  return (
    <>
      <Hero />

      <section className="bg-gray-50 px-5 sm:px-8 md:px-16 py-8 md:py-12">
        <div className="max-w-7xl mx-auto">

          <p className="text-blue-600 font-semibold text-sm mb-2">
            WHAT'S HAPPENING
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Upcoming Events
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            <Card
              title="Tech Fest 2027"
              date="15 February 2027"
              venue="Main Auditorium"
            />

            <Card
              title="Cultural Night"
              date="20 February 2027"
              venue="College Ground"
            />

            <Card
              title="CodeSprint"
              date="25 February 2027"
              venue="Computer Lab"
            />
          </div>

        </div>
      </section>
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
