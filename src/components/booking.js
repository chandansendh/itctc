export const getBookings = () =>
  JSON.parse(localStorage.getItem("bookings")) || [];

export const bookTicket = (ticket) => {
  const bookings = getBookings();

  const usedSeats = bookings.filter(
    (b) =>
      b.trainName === ticket.trainName &&
      b.passenger.class === ticket.passenger.class &&
      b.passenger.quota === ticket.passenger.quota,
  ).length;

  const availableSeats =
    ticket.train.seats[ticket.passenger.class][ticket.passenger.quota];

  const status = usedSeats < availableSeats ? "CONFIRMED" : "WAITING";

  const newTicket = {
    ...ticket,
    status,
    id: Date.now(),
  };

  localStorage.setItem("bookings", JSON.stringify([...bookings, newTicket]));

  return newTicket;
};

export const cancelBooking = (id) => {
  const bookings = getBookings();
  const updated = bookings.filter((b) => b.id !== id);
  localStorage.setItem("bookings", JSON.stringify(updated));
};