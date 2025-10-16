import { Routes, Route } from 'react-router-dom';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Projects from './components/Project.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import './index.css';
export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Helmet>
        <title>Your Name – Portfolio</title>
        <meta name="description" content="Full-stack developer portfolio" />
      </Helmet>

      <Navbar />

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-10 overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          {/* <Route path="/about" element={<About />} /> */}
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}


