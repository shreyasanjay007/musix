import { IoIosSearch } from "react-icons/io";
import { RiHomeFill } from "react-icons/ri";
import { TbCategory2 } from "react-icons/tb";
import { useLocation, useNavigate, useParams } from "react-router";

export default function NavBox() {
  const location = useLocation();
  const navigate = useNavigate();
  const navs = [
    {
      icon: <RiHomeFill size={20} />,
      name: "Home",
    },
    {
      icon: <IoIosSearch size={20} />,
      name: "Search",
    },
    {
      icon: <TbCategory2 size={20} />,
      name: "Explore",
    },
  ];
  return (
    <div className="h-1/4 w-full border rounded-lg p-4 flex flex-col gap-1 text-white/50 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 ">
      {navs.map((item, idx) => {
        return (
          <button
            key={idx}
            className={`h-1/3 w-full flex gap-2 cursor-pointer hover:bg-white/20 items-center px-1 rounded-lg hover:text-white 
${location.pathname === `/${item.name.toLowerCase()}` ? "text-white" : "text-white/50"}
`}
            onClick={() => navigate(`/${item.name.toLowerCase()}`)}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        );
      })}
    </div>
  );
}
