import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Search from "./pages/Search";
import { getUser } from "./components/auth";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import Profile from "./pages/Profile";
import Payment from "./pages/Payment";
import Navbar from "./pages/Navbar";

const PrivateRoute = ({ children }) => {
  return getUser() ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
      <BrowserRouter>
          <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/search"
            element={
              <PrivateRoute>
                <Search />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <Admin />
              </PrivateRoute>
            }
          />
          <Route
            path="/booking"
            element={
              <PrivateRoute>
                <Booking />
              </PrivateRoute>
            }
          />

          <Route
            path="/confirmation"
            element={
              <PrivateRoute>
                <Confirmation />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <PrivateRoute>
                <Payment />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
  );
}
