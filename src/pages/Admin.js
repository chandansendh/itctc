import { useState } from "react";
import { addTrain } from "../components/train";
import { isAdmin } from "../components/auth";

export default function Admin() {
  const [train, setTrain] = useState({
    name: "",
    source: "",
    destination: "",
    date: "",
    seats: {
      "SL": { General: 0, Tatkal: 0 },
      "3A": { General: 0, Tatkal: 0 },
      "2A": { General: 0, Tatkal: 0 },
    },
  });



  if (!isAdmin()) {
    return <h2 className="text-center mt-10">Access Denied</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    addTrain(train);
    alert("Train added");
    setTrain({ name: "", source: "", destination: "" });
  };

  return (
    <div className="p-6 max-w-lg w-[600px] mx-auto border-4 m-3 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Add Train</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full border p-2"
          placeholder="Train Name"
          value={train.name}
          onChange={(e) => setTrain({ ...train, name: e.target.value })}
        />
        <input
          className="w-full border p-2"
          placeholder="Source"
          value={train.source}
          onChange={(e) => setTrain({ ...train, source: e.target.value })}
        />
        <input
          className="w-full border p-2"
          placeholder="Destination"
          value={train.destination}
          onChange={(e) => setTrain({ ...train, destination: e.target.value })}
        />
        <input
          type="date"
          className="w-full border p-2"
          value={train.date}
          onChange={(e) => setTrain({ ...train, date: e.target.value })}
        />
        <hr />
        <h3 className="font-semibold mt-4 text-xl">Seat Configuration</h3>
        <div className="flex flex-wrap items-center justify-center">
          {["SL", "3A", "2A"].map((cls) => (
            <div key={cls} className="border p-2 rounded mb-2 mr-2">
              <p className="font-semibold flex items-center justify-center bg-green-400">{cls}</p>

              <input
                type="number"
                placeholder="General Quota"
                className="border p-2 w-36 mb-1"
                onChange={(e) =>
                  setTrain({
                    ...train,
                    seats: {
                      ...train.seats,
                      [cls]: {
                        ...train.seats[cls],
                        General: Number(e.target.value),
                      },
                    },
                  })
                }
              />
              <br />
              <input
                type="number"
                placeholder="Tatkal Quota"
                className="border p-2 w-36"
                onChange={(e) =>
                  setTrain({
                    ...train,
                    seats: {
                      ...train.seats,
                      [cls]: {
                        ...train.seats[cls],
                        Tatkal: Number(e.target.value),
                      },
                    },
                  })
                }
              />
            </div>
          ))}
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded font-semibold">
          Add Train
        </button>
      </form>
    </div>
  );
}
