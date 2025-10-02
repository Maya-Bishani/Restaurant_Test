import { BsCartFill } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/Cartcontext";

export default function NavBar({ title, showBack = true, onCartClick }) {
  const navigate = useNavigate();
  const { totalItems } = useCart(); 
  return (
    <div className="w-full fixed z-50 left-0 right-0 top-0 flex items-center justify-between p-4 bg-[#dedede] shadow-md mb-7 text-[#005074]">
      <div className="flex-shrink-0">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 border-2 border-[#005074]  cursor-pointer px-2 py-1 rounded-md "
          >
            <IoIosArrowBack size={16} />
            <span className="text-sm">Back</span>
          </button>
        )}
      </div>
      <h1 className="absolute left-1/2 transform -translate-x-1/2 text-base font-bold truncate max-w-[60%] text-center ">
        {title}
      </h1>
      <div className="flex-shrink-0 relative">
        <button onClick={onCartClick} className=" relative">
          <BsCartFill size={24} />
          <span className="absolute -top-2 -right-2 bg-[#005074] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {totalItems}
          </span>
        </button>
      </div>
    </div>
  );
}
