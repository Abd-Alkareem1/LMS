import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NavbarOne from './Components/navbar1';
import NavbarTwo from './Components/navbar2';
import Footer from './Components/footer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Components/home';
import Contact from './Components/contact';
import Course from './Components/course';
import About from './Components/about';
import Login from './Components/login';
import Signup from './Components/signup';

function App() {
  return (
    <BrowserRouter>
      <NavbarOne />
      <NavbarTwo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/course" element={<Course />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<h1 className='notFound text-center'>404 Not Found</h1>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
