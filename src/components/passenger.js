export const getPassengers = () =>
  JSON.parse(localStorage.getItem("passengers")) || [];

export const addPassenger = (passenger) => {
  const passengers = getPassengers();
  localStorage.setItem(
    "passengers",
    JSON.stringify([...passengers, passenger]),
  );
};
