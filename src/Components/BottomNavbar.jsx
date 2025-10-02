import { BsHouseFill, BsSearch, BsList, BsWhatsapp } from "react-icons/bs";
export default function BottomNavBar() {
  return (
    <div className=" fixed bottom-0 left-0 right-0 bg-[#005074]  shadow-md flex justify-around items-center py-3 z-50">
      <button className="flex flex-col items-center text-white">
        <BsList size={22} />
      </button>
      <button className="flex flex-col items-center text-white">
        <BsHouseFill size={22} />
      </button>
      <button className="flex flex-col items-center text-white">
        <BsSearch size={22} />
      </button>
      <button className="flex flex-col items-center text-white ">
        <BsWhatsapp size={22} />
      </button>
    </div>
  );
}
