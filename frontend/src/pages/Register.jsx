import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosConfig';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear any previous notification
    setMessage('');
    setMessageType('');

    // Check whether any mandatory field is empty
    if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.password.trim() ||
        !formData.confirmPassword.trim()
    ) {
        setMessage('Please provide all mandatory information to proceed.');
        setMessageType('error');
        return;
    }

    // Check whether email is in a valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
        setMessage('Please enter a valid email address.');
        setMessageType('error');
        return;
    }

    // Check whether passwords match
    if (formData.password !== formData.confirmPassword) {
        setMessage('Passwords do not match.');
        setMessageType('error');
        return;
    }

    try {
      await axiosInstance.post('/api/auth/register', formData);
      setMessage('Registration successful.');
      setMessageType('success');
      setTimeout(() => {navigate('/login');}, 2000); // Redirects user to login page within 3 seconds 
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed. Please try again.');
      setMessageType('error');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} noValidate className="bg-gray-100 p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>

        {/* Success & error notification */}
				{message && (
          <div
            className={`p-3 rounded mb-4 ${
              messageType === 'success'
                ? 'bg-green-100 border border-green-300 text-green-700'
                : 'bg-red-100 border border-red-300 text-red-700'
            }`}
            role={messageType === 'error' ? 'alert' : 'status'}
          >
            <span>{message}</span>
          </div>
        )}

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
