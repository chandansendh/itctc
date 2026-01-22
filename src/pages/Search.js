import { useState } from "react";
import { searchTrains } from "../components/train";
import { useNavigate, Link } from "react-router-dom";
import { getBookings } from "../components/booking";
import {isAdmin} from "../components/auth"


export default function Search() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [results, setResults] = useState([]);
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {
    setResults(searchTrains(source, destination, date));

  };
  const getAvailability = (train, cls, quota) => {
    const bookings = getBookings();

    const used = bookings.filter(
      (b) =>
        b.trainName === train.name &&
        b.passenger.class === cls &&
        b.passenger.quota === quota,
    ).length;

    return train.seats[cls][quota] - used;
  };


  return (
    <div>
      <div className="flex justify-center mb-4">
        {isAdmin() ? (
          <Link
            to="/admin"
            className=" text-white font-semibold bg-blue-400 rounded-md mt-4 h-8 w-20 flex justify-center items-center hover:bg-blue-600"
          >
            Admin
          </Link>
        ) : (
          <Link
            to="/profile"
            className=" text-white font-semibold bg-blue-400 rounded-md mt-4 h-8 w-20 flex justify-center items-center hover:bg-blue-600"
          >
            Profile
          </Link>
        )}
      </div>

      <div className="p-6 max-w-[800px] mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center">Search Trains</h1>

        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 flex-1"
            placeholder="Source"
            onChange={(e) => setSource(e.target.value)}
          />
          <input
            className="border p-2 flex-1"
            placeholder="Destination"
            onChange={(e) => setDestination(e.target.value)}
          />
          <input
            type="date"
            className="border p-2 flex-1"
            onChange={(e) => setDate(e.target.value)}
          />

          <button
            onClick={handleSearch}
            className="bg-green-600 text-white px-4 rounded hover:bg-green-800"
          >
            Search
          </button>
        </div>

        {results.map((t, i) => (
          <div key={i} className="border p-3 rounded mb-2 w-full">
            <h3 className="font-bold text-3xl">{t.name}</h3>
            <p className=" font-semibold text-lg">
              {t.source} → {t.destination}
            </p>
            <div className="mt-2 text-md flex">
              {["SL", "3A", "2A"].map((cls) => (
                <div key={cls} className="m-4">
                  <b>{cls}</b> : General ({getAvailability(t, cls, "General")})
                  | Tatkal ({getAvailability(t, cls, "Tatkal")})
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/booking", { state: { train: t } })}
              className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
