import { useLocation, Link } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();

  return (
    <div className="p-6 max-w-md mx-auto text-center flex justify-center items-center flex-wrap flex-col">
      <h2 className="text-3xl font-bold mb-4 text-green-600">
        Payment Successful
      </h2>
      <div className="text-2xl font-bold mb-4">Booking Confirmed</div>
      <div className="mb-4">Train: {state.trainName}</div>
      <div className="mb-4">Passenger: {state.passenger.name}</div>
      <div className="font-semibold mb-4">Status: {state.status}</div>
      <Link
        to="/profile"
        className="font-bold text-white text-xl bg-blue-500 rounded-md h-16 w-44 flex justify-center items-center hover:bg-blue-700"
      >
        Got to Profile
      </Link>
    </div>
  );
}
