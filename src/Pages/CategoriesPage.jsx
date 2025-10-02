import { useState, useEffect } from "react";
import { getCategories } from "../api/index";
import { useNavigate } from "react-router-dom";
import NavBar from "../Components/Navbar";
import SearchBar from "../Components/SearchBar";
import Spinner from "../Components/Spinner";
import BottomNavBar from "../Components/BottomNavbar";
export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await getCategories();
      setCategories(data);
      setFilteredCategories(data);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    setFilteredCategories(
      categories.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, categories]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f3f3]">
      <NavBar title="In Room Dining" />
      <div className="w-full px-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search for Categories...."
        />
      </div>
      <div className="flex-1 p-4 flex flex-col gap-4 mb-12 w-full">
        {loading && (
          <div className="flex items-center justify-center w-full mt-20">
            <Spinner size="w-16 h-16" color="border-[#005074]" />
          </div>
        )}

        {!loading && filteredCategories.length === 0 && (
          <div className="text-gray-600 font-bold mt-20">
            No matching results
          </div>
        )}

        {!loading && filteredCategories.length > 0 && (
      <div className="flex flex-wrap -m-2">
      {filteredCategories.map((cat) => (
        
          <div
            key={cat.id}
           onClick={() => navigate(`/category/${cat.id}`, { state: { category: cat } })}
           className="cursor-pointer relative w-1/2 md:w-1/4 p-2"
          >

          <div className="rounded-xl overflow-hidden bg-gray-200">
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-32 object-cover rounded-xl"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-black/50 text-white text-center py-1 px-2 rounded">
              {cat.name}
            </div>
          </div>
        </div>
      ))}
    </div>
        )}
      </div>

      <BottomNavBar />
    </div>
  );
}
