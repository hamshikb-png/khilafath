import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import About from './Components/About/About';
import Home from './Components/Header/Header';
import Gallery from './Components/Gallery/Gallery';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import Events from './Components/Events/Events';
import Contactus from './Components/Contactus/Contactus';
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/events" element={<Events />} />
        <Route path="/contactus" element={<Contactus/>}/>
      </Routes>
    </div>
  );
}

export default App;
