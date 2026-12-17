import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Tasks from './pages/Tasks';
import Booking from './pages/Booking';
import Payment from './pages/Payment';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/storage-units" element={<Tasks />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment/:bookingId" element={<Payment />} />
      </Routes>
    </Router>
  );
}

export default App;
