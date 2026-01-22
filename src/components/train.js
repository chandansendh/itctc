export const getTrains = () => JSON.parse(localStorage.getItem("trains")) || [];

export const addTrain = (train) => {
  const trains = JSON.parse(localStorage.getItem("trains")) || [];
  localStorage.setItem("trains", JSON.stringify([...trains, train]));
};

export const searchTrains = (source, destination, date) => {
  const trains = JSON.parse(localStorage.getItem("trains")) || [];
  return trains.filter(
    (t) =>
      t.source === source && t.destination === destination && t.date === date,
  );
};

