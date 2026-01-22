import { useState } from "react";
import { login } from "../components/auth";
import { useNavigate,Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(email, password);

    if (success){
        if (email === "admin@irctc.com") {
          navigate("/admin");
        } else {
          navigate("/search");
        }}

    else {alert("Invalid credentials");}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-xl shadow w-100 h-80">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Login
        </button>
        <p className=" p-5">Don't have an account <Link to="/signup" className=" text-blue-400">SignUp</Link></p>
      </form>
    </div>
  );
}
