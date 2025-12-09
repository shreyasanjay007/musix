import { useState } from "react";
import { useNavigate } from "react-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleClick = () => {
    localStorage.setItem("Email", email);
    localStorage.setItem("Password", password);
    navigate("/login");
  };

  return (
    <div
      className="h-screen w-screen bg-black text-white flex justify-center items-center
      p-4"
    >
      <div className="h-full w-full   flex">
        <div className="h-full w-1/2">
          <img className="h-full w-full bg-purple-900 rounded-lg" />
        </div>
        <div className="h-full w-1/2 flex flex-col items-center justify-center px-20 space-y-5 ">
          <h1 className="text-4xl">Create an Account</h1>
          <p>
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="border-none outline-none bg-transparent text-purple-500"
            >
              Login
            </button>{" "}
          </p>

          <input
            className="h-12 w-full bg-white/50 rounded-lg px-2 outline-none border-none"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="h-12 w-full bg-white/50 rounded-lg px-2 outline-none border-none"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="h-12 w-full bg-violet-500 cursor-pointer rounded-lg px-2 outline-none border-none"
            onClick={handleClick}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
