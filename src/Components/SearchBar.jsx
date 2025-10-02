import { FiSearch } from "react-icons/fi";
export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="p-4 mx-auto flex justify-center mt-16">
      <div className="relative w-full">
        <FiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-[#005074] " />
        <input
          type="text"
          placeholder={placeholder || "Search.."}
          className="w-full p-2 pl-8 border-2 border-[#005074] rounded  text-gray-400"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
