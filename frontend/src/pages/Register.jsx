import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosConfig';
import Notification from '../components/Notification';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [notification, setNotification] = useState({ message: '', type: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear any previous notification
    setNotification({ message: '', type: '' });

    // Check whether any mandatory field is empty
    if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.password.trim() ||
        !formData.confirmPassword.trim()
    ) {
        setNotification({
          message:'Please provide all mandatory information to proceed.',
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

    // Check whether passwords match
    if (formData.password !== formData.confirmPassword) {
        setNotification({
          message: 'Passwords do not match.',
          type: 'error'
        });
        return;
    }

    try {
      await axiosInstance.post('/api/auth/register', formData);
      setNotification({
        message: 'Registration successful.',
        type: 'success'
      });
      setTimeout(() => {navigate('/login');}, 2000); // Redirects user to login page within 3 seconds 
    } catch (error) {
      setNotification({
        message: error.response?.data?.message || 'Registration failed. Please try again.',
        type: 'error'
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} noValidate className="bg-gray-100 p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>

        {/* Success & error notification */}
        <Notification message={notification.message} type={notification.type}/>

        <label className="block text-sm font-medium mb-2">Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block text-sm font-medium mb-2">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block text-sm font-medium mb-2">Confirm Password</label>
        <input
          type="password"
          placeholder="Enter your password again to confirm"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-800">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
