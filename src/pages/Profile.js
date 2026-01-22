import { getUser, logout } from "../components/auth";
import { getBookings, cancelBooking } from "../components/booking";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addPassenger, getPassengers } from "../components/passenger";


export default function Profile() {
  const user = getUser();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState(getBookings());
  const [masterPassengers, setMasterPassengers] = useState(getPassengers());

  const [newPassenger, setNewPassenger] = useState({
    name: "",
    age: "",
    gender: "",
  });


  const handleCancel = (id) => {
    cancelBooking(id);
    setBookings(getBookings());
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
    <Link to='/search' className=" font-semibold bg-blue-500 rounded-md h-8 w-12 flex justify-center items-center">Back</Link>
      <h2 className="text-xl font-bold mb-2">Profile</h2>
      <p className="mb-4">Email: {user.email}</p>

      <h3 className="font-semibold mb-2">My Bookings</h3>

      {bookings.length === 0 && <p>No bookings yet</p>}

      {bookings.map((b) => (
        <div key={b.id} className="border p-3 mb-2 rounded">
          <p>
            <b>Train:</b> {b.trainName}
          </p>
          <p>
            <b>Passenger:</b> {b.passenger.name}
          </p>
          <p>
            <b>Status:</b> {b.status}
          </p>
          <button
            onClick={() => handleCancel(b.id)}
            className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      ))}
      {masterPassengers.map((p, i) => (
        <div key={i} className="text-sm border p-2 mb-1 rounded">
          {p.name} ({p.age}, {p.gender})
        </div>
      ))}
      <h3 className="font-semibold mt-6 mb-2">Passenger Master List</h3>

      <div className="border p-3 rounded mb-4">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Name"
          onChange={(e) =>
            setNewPassenger({ ...newPassenger, name: e.target.value })
          }
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Age"
          onChange={(e) =>
            setNewPassenger({ ...newPassenger, age: e.target.value })
          }
        />
        <select
          className="border p-2 w-full mb-2"
          onChange={(e) =>
            setNewPassenger({ ...newPassenger, gender: e.target.value })
          }
        >
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <button
          onClick={() => {
            addPassenger(newPassenger);
            setMasterPassengers(getPassengers());
          }}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Save Passenger
        </button>
      </div>

      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        className="mt-4 bg-gray-700 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
