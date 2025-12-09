import { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isCorrect, setIsCorrect] = useState(true);
  const navigate = useNavigate();

  const handleClick = () => {
    const storedEmail = localStorage.getItem("Email");
    const storedPassword = localStorage.getItem("Password");

    if (storedEmail === email && storedPassword === password) {
      navigate("/home");
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <div
      className="h-screen w-screen bg-black text-white flex justify-center items-center
      p-4"
    >
      <div className="h-full w-full   flex flex-row-reverse">
        <div className="h-full w-1/2">
          <img className="h-full w-full bg-purple-900 rounded-lg" />
        </div>
        <div className="h-full w-1/2 flex flex-col items-center justify-center px-20 space-y-5 ">
          <h1 className="text-4xl">Login to your Account</h1>
          <p>
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/")}
              className="border-none outline-none bg-transparent text-purple-500"
            >
              Signup
            </button>{" "}
          </p>

          <input
            className="h-12 w-full bg-white/50 rounded-lg px-2 outline-none border-none"
            style={{ border: isCorrect ? "" : "1px solid red" }}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="h-12 w-full bg-white/50 rounded-lg px-2 outline-none border-none"
            style={{ border: isCorrect ? "" : "1px solid red" }}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="h-12 w-full bg-violet-500 cursor-pointer rounded-lg px-2 outline-none border-none"
            onClick={handleClick}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
