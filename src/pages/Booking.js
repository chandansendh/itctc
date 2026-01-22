import { useState } from "react";
import { bookTicket } from "../components/booking";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getPassengers } from "../components/passenger";
import { getUser } from "../components/auth"


export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const currentUser = getUser()

  const [passenger, setPassenger] = useState({
    name: "",
    age: "",
    gender: "",
    berth: "",
  });
  const masterPassengers = getPassengers();

const handleBook = () => {
  const ticket = bookTicket({
    email: currentUser.email,
    train: state.train,
    trainName: state.train.name,
    passenger,
  });

  navigate("/payment", { state: ticket });
};


  return (
    <div className="p-6 max-w-md mx-auto border-2 rounded-xl mt-4">
      <Link
        to="/search"
        className="font-semibold bg-blue-500 rounded-md h-8 w-32 flex justify-center items-center mb-5"
      >
        Back to Search
      </Link>
      <h2 className="text-xl font-bold mb-4">Booking - {state.train.name}</h2>
      <select
        className="w-full border p-2 mb-3"
        onChange={(e) => {
          const p = masterPassengers[e.target.value];
          if (p) {
            setPassenger((prev) => ({
              ...prev,
              name: p.name,
              age: p.age,
              gender: p.gender,
            }));
          }
        }}
      >
        <option value="">Select Saved Passenger</option>
        {masterPassengers.map((p, i) => (
          <option key={i} value={i}>
            {p.name}
          </option>
        ))}
      </select>

      <input
        className="w-full border p-2 mb-2"
        placeholder="Passenger Name"
        value={passenger.name}
        onChange={(e) => setPassenger({ ...passenger, name: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-2"
        placeholder="Age"
        value={passenger.age}
        onChange={(e) => setPassenger({ ...passenger, age: e.target.value })}
      />

      <select
        className="w-full border p-2 mb-2"
        value={passenger.gender}
        onChange={(e) => setPassenger({ ...passenger, gender: e.target.value })}
      >
        <option value="">Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <select
        className="w-full border p-2 mb-2"
        onChange={(e) => setPassenger({ ...passenger, berth: e.target.value })}
      >
        <option>Berth Preference</option>
        <option>Lower</option>
        <option>Middle</option>
        <option>Upper</option>
      </select>
      <select
        className="w-full border p-2 mb-2"
        onChange={(e) => setPassenger({ ...passenger, class: e.target.value })}
      >
        <option>Select Class</option>
        <option>SL</option>
        <option>3A</option>
        <option>2A</option>
      </select>

      <select
        className="w-full border p-2 mb-2"
        onChange={(e) => setPassenger({ ...passenger, quota: e.target.value })}
      >
        <option>Select Quota</option>
        <option>General</option>
        <option>Tatkal</option>
      </select>

      <button
        onClick={handleBook}
        className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-800"
      >
        Proceed to Payment
      </button>
    </div>
  );
}
