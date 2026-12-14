import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axiosConfig';
import Notification from '../components/Notification';

// Payment screen (payment story R1.1, R1.2, R2.3).
// Reached from "Book" on the Storage Units page, which creates a booking and navigates here.
const Payment = () => {
  const { bookingId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [formData, setFormData] = useState({ cardHolderName: '', cardNumber: '', expiryDate: '', cvv: '' });
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [errors, setErrors] = useState([]);
  const [transactionId, setTransactionId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const authHeader = { headers: { Authorization: `Bearer ${user?.token}` } };

  // Load the booking so the customer can see what they are paying for (R1.1).
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    axiosInstance
      .get(`/api/bookings/${bookingId}`, { headers: { Authorization: `Bearer ${user.token}` } })
      .then((response) => setBooking(response.data))
      .catch((error) =>
        setNotification({ message: error.response?.data?.message || 'Could not load booking.', type: 'error' })
      );
  }, [bookingId, user, navigate]);

  const handleChange = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' });
    setErrors([]);

    // R1.2: every card field is mandatory.
    if (Object.values(formData).some((value) => !value.trim())) {
      setNotification({ message: 'Please enter card details', type: 'error' });
      return;
    }

    setSubmitting(true);
    try {
      const response = await axiosInstance.post('/api/payments', { bookingId, ...formData }, authHeader);
      setTransactionId(response.data.transactionId);
      setBooking({ ...booking, status: 'Confirmed' });
      setNotification({ message: 'Payment successful. Your booking is confirmed.', type: 'success' });
    } catch (error) {
      const data = error.response?.data || {};
      setErrors(data.errors || []);
      setNotification({
        message: data.reason ? `${data.message}: ${data.reason}` : data.message || 'Payment failed. Please try again.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const paid = booking?.status === 'Confirmed';

  return (
    <div className="max-w-md mx-auto mt-12">
      <form onSubmit={handleSubmit} noValidate className="bg-gray-100 p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Payment</h1>

        {booking && (
          <div className="mb-4 p-3 bg-white rounded border">
            <p><strong>Unit:</strong> {booking.storageUnit?.unitId} ({booking.storageUnit?.unitSize}, {booking.storageUnit?.location})</p>
            <p><strong>Amount:</strong> ${booking.amount}</p>
            <p><strong>Status:</strong> {booking.status}</p>
          </div>
        )}

        <Notification message={notification.message} type={notification.type} />
        {errors.length > 0 && (
          <ul className="mb-4 list-disc list-inside text-red-700">
            {errors.map((err) => <li key={err}>{err}</li>)}
          </ul>
        )}
        {transactionId && <p className="mb-4"><strong>Transaction ID:</strong> {transactionId}</p>}

        {!paid && (
          <>
            <label className="block text-sm font-medium mb-2">Cardholder Name</label>
            <input type="text" placeholder="Name on card" value={formData.cardHolderName}
              onChange={handleChange('cardHolderName')} className="w-full mb-4 p-2 border rounded" />

            <label className="block text-sm font-medium mb-2">Card Number</label>
            <input type="text" inputMode="numeric" placeholder="4242 4242 4242 4242" value={formData.cardNumber}
              onChange={handleChange('cardNumber')} className="w-full mb-4 p-2 border rounded" />

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Expiry (MM/YY)</label>
                <input type="text" placeholder="MM/YY" value={formData.expiryDate}
                  onChange={handleChange('expiryDate')} className="w-full mb-4 p-2 border rounded" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input type="password" inputMode="numeric" placeholder="123" value={formData.cvv}
                  onChange={handleChange('cvv')} className="w-full mb-4 p-2 border rounded" />
              </div>
            </div>

            <button type="submit" disabled={submitting || !booking}
              className="w-full bg-yellow-600 text-white p-2 rounded hover:bg-green-800 disabled:opacity-50">
              {submitting ? 'Processing...' : 'Pay Now'}
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default Payment;
