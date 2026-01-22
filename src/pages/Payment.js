import { useNavigate, useLocation } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const handlePayment = () => {
    // simulate payment delay
    setTimeout(() => {
      navigate("/confirmation", { state });
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Payment Gateway</h2>

        <div className="border p-3 rounded mb-3">
          <p>
            <b>Train:</b> {state.trainName}
          </p>
          <p>
            <b>Passenger:</b> {state.passenger.name}
          </p>
          <p>
            <b>Amount:</b> ₹500
          </p>
        </div>

        <select className="w-full border p-2 mb-3">
          <option>Debit Card</option>
          <option>Credit Card</option>
          <option>UPI</option>
        </select>

        <button
          onClick={handlePayment}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Pay Now
        </button>

        <p className="text-xs text-gray-500 text-center mt-3">
          * This is a mock payment (no real transaction)
        </p>
      </div>
    </div>
  );
}
