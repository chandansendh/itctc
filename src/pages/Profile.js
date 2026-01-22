import { getUser, logout } from "../components/auth";
import { getBookings, cancelBooking } from "../components/booking";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addPassenger, getPassengers } from "../components/passenger";

export default function Profile() {
  const user = getUser();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [masterPassengers, setMasterPassengers] = useState(getPassengers());

  const [newPassenger, setNewPassenger] = useState({
    name: "",
    age: "",
    gender: "",
  });

  useEffect(() => {
    const allBookings = getBookings();
    setBookings(allBookings.filter(b => b.email === user.email));
  }, [user.email]);

  const handleCancel = (id) => {
    cancelBooking(id);

    const allBookings = getBookings();
    setBookings(allBookings.filter(b => b.email === user.email));
  };

  return (
    <div className="p-6 max-w-xl mx-auto border-2 mt-4 rounded-xl">
      <Link
        to="/search"
        className=" font-semibold bg-blue-500 rounded-md h-8 w-32 flex justify-center items-center"
      >
        Back to Search
      </Link>
      <h2 className="text-xl font-bold mb-2 flex justify-center items-center">
        Profile
      </h2>
      <p className="mb-4 font-semibold text-lg">Email: {user.email}</p>

      <h3 className="font-semibold mb-2 flex justify-center items-center text-lg">
        My Bookings
      </h3>

      {bookings.length === 0 && (
        <p className="flex justify-center items-center">No bookings yet</p>
      )}

      {bookings.map((b) => (
        <div
          key={b.id}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-2xl font-bold text-gray-800">{b.trainName}</h3>
            <span
              className={`px-2 py-1 text-xs rounded font-semibold
          ${
            b.status === "CONFIRMED"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
            >
              {b.status}
            </span>
          </div>
          <div className="text-md text-gray-600 space-y-1">
            <p>
              <span className=" font-bold">Passenger:</span> {b.passenger.name}
            </p>
            <p>
              <span className="font-bold">Class: </span> {b.passenger.class} |{" "}
              <span className="font-bold"> Quota: </span> {b.passenger.quota}
            </p>
            <p>
              <span className="font-bold">Berth:</span> {b.passenger.berth}
            </p>
          </div>
          <div className="mt-4 text-right">
            <button
              onClick={() => handleCancel(b.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-sm transition"
            >
              Cancel Ticket
            </button>
          </div>
        </div>
      ))}

      {masterPassengers.map((p, i) => (
        <div
          key={i}
          className="flex items-center justify-between bg-gray-50 border border-gray-200 p-3 mb-2 rounded-lg shadow-sm hover:shadow transition"
        >
          <div>
            <p className="text-sm font-semibold text-gray-800">{p.name}</p>
            <p className="text-xs text-gray-500">
              Age: {p.age} • Gender: {p.gender}
            </p>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 font-medium">
            Saved
          </span>
        </div>
      ))}

      <h3 className="font-semibold text-lg mt-6 mb-2 flex justify-center items-center">
        Passenger Master List
      </h3>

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
