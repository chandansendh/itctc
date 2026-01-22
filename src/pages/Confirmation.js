import { useLocation } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();

  return (
    <div className="p-6 max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold mb-2 text-green-600">
        Payment Successful
      </h2>
      <h2 className="text-2xl font-bold mb-2">Booking Confirmed</h2>
      <p className="mb-2">Train: {state.trainName}</p>
      <p className="mb-2">Passenger: {state.passenger.name}</p>
      <p className="font-semibold">Status: {state.status}</p>
    </div>
  );
}
