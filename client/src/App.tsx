import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import NavBox from "./components/NavBox";
import Library from "./components/Library";
import Home from "./components/Home";
import PlayBar from "./components/PlayBar";
import RecentlyPlayed from "./components/RecentlyPlayed";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  // const handleClick = () => {
  //   localStorage.removeItem("Email");
  //   localStorage.removeItem("Password");
  //   navigate("/login");
  // };

  useEffect(() => {
    if (localStorage.getItem("Email") && localStorage.getItem("Password")) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  if (!isLoggedIn) {
    navigate("/signup");
  }

  return (
    <div className="h-screen w-screen flex bg-[url(/ambientbg.webp)] bg-cover bg-center text-white relative">
      <div className="absolute h-screen w-screen bg-black/40 top-0 left-0"></div>
      <div className="h-full w-1/4 p-4 flex flex-col gap-4">
        <NavBox />
        <Library />
      </div>

      <div className="h-full w-1/2  py-4 flex flex-col gap-4">
        <Home />
        <PlayBar />
      </div>
      <div className="h-full w-1/4  p-4">
        <RecentlyPlayed />
      </div>
    </div>
  );
}
