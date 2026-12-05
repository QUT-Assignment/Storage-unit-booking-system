import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosConfig';
import Notification from '../components/Notification';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [notification, setNotification] = useState({ message: '', type: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear any previous notification
    setNotification({ message: '', type: '' });

    // Check whether any mandatory field is empty
    if (
        !formData.email.trim() ||
        !formData.password.trim()
    ) {
        setNotification({
          message:'Please enter your login details.',
          type: 'error'
        });
        return;
    }

    // Check whether email is in a valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
        setNotification({
          message: 'Please enter a valid email address.',
          type: 'error'
        });
        return;
    }

    try {
      const response = await axiosInstance.post('/api/auth/login', formData);
      login(response.data);
      setNotification({
        message: 'Login successful.',
        type: 'success'
      });
      setTimeout(() => {navigate('/');}, 2000); // Redirects user to login page within 3 seconds
    } catch (error) {
      setNotification({
        message: error.response?.data?.message || 'Login failed. Please try again.',
        type: 'error'
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} noValidate className="bg-gray-100 p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        {/* Success & error notification */}
        <Notification message={notification.message} type={notification.type}/>

        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block text-sm font-medium mb-2">Password</label>
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
        
        <button type="submit" className="w-full bg-yellow-600 text-white p-2 rounded hover:bg-green-800">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
