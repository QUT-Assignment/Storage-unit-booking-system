import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axiosConfig';
import { useLocation, useNavigate } from 'react-router-dom';
import Notification from '../components/Notification';
import React, { useState } from 'react';

const Booking = () => {
  const { user } = useAuth(); // Access user token from context
  const location = useLocation();
  const navigate = useNavigate();
  // Safely extract the passed values
  const { unitId, amount } = location.state || {};
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    mobileNumber: '',
    startDate: '',
    endDate: '',
    unitId: unitId || '', // Use the passed unitId or default to an empty string
    amount: amount || 100,
    userId: user?user.id:''
});
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });

  /*useEffect(() => {
    // Fetch profile data from the backend
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get('/api/create-booking', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setFormData({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
          address: response.data.address,
          mobileNumber: response.data.mobileNumber,
          startDate: response.data.startDate,
          endDate: response.data.endDate,
          unitId: response.data.unitId
        });
      } catch (error) {
        alert('Failed to fetch booking information. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchProfile();
  }, [user]);*/

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' });

    // Check whether any mandatory field is empty
    if (
        !formData.firstName.trim() ||
        !formData.lastName.trim() ||
        !formData.email.trim() ||
        !formData.mobileNumber.trim() ||
        !formData.address.trim() ||
        !formData.startDate.trim() ||
        !formData.endDate.trim() 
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

    setLoading(true);
    try {
      const response = await axiosInstance.post('/api/create-booking', formData, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      // Booking is created as 'Pending Payment', so go straight to the payment screen.
      navigate(`/payment/${response.data._id}`);
    } catch (error) {
      setNotification({
        message: error.response?.data?.message || 'Failed to create booking. Please try again.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-20">Loading...</div>;
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} className="bg-gray-100 p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Create Booking</h1>
        {notification.message && (
      <Notification message={notification.message} type={notification.type} />
)}
        
        <label className="block text-sm font-medium mb-2">First Naame</label>
        <input
          type="text"
          placeholder="FirstName"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

         <label className="block text-sm font-medium mb-2">Last Naame</label>
        <input
          type="text"
          placeholder="LastName"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
        

         <label className="block text-sm font-medium mb-2">Address</label>
        <input
          type="text"
          placeholder="Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

         <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
        

         <label className="block text-sm font-medium mb-2">Mobile Number </label>
        <input
          type="text"
          placeholder="Mobile Number"
          value={formData.mobileNumber}
          onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
        

         <label className="block text-sm font-medium mb-2">Start Date</label>
        <input
          type="text"
          placeholder="Start Date"
          value={formData.startDate}
          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
        

         <label className="block text-sm font-medium mb-2">End Date</label>
        <input
          type="text"
          placeholder="End Date"
          value={formData.endDate}
          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />      
        
        <input
          type="hidden"
          placeholder="Unit ID"
          value={formData.unitId}
          onChange={(e) => setFormData({ ...formData, unitId: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <input
          type="hidden"
          placeholder="Amount"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <input
          type="hidden"
          placeholder="User ID"
          value={formData.userId}
          onChange={(e) => setFormData({ ...formData, user: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />
                      
        <button type="submit" className="w-full bg-yellow-600 text-white p-2 rounded hover:bg-yellow-800">
          {loading ? 'Creating...' : 'Create Booking'}
        </button>
      </form>
    </div>
  );
};

export default Booking;
