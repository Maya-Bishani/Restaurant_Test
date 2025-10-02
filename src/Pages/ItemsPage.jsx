import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getCategories, getItemsByCategory } from "../api/index";
import NavBar from "../Components/Navbar";
import Spinner from "../Components/Spinner";
import ItemDetailsPopup from "../Components/ItemDetailsPopup";
import SearchBar from "../Components/SearchBar";
import { useCart } from "../Context/Cartcontext";
export default function ItemsPage() {
  const location = useLocation();
  const selectedCategoryFromNav = location.state?.category || null;
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(selectedCategoryFromNav);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");
  const { addToCart, totalItems, totalPrice } = useCart();
  useEffect(() => {
    (async () => {
      const data = await getCategories();
      setCategories(data);
      if (!activeCategory && data.length > 0) setActiveCategory(data[0]);
    })();
  }, []);
  useEffect(() => {
    if (!activeCategory) return;
    (async () => {
      setLoading(true);
      const res = await getItemsByCategory(activeCategory.id);
      setItems(res.data || []);
      setFilteredItems(res.data || []);
      setLoading(false);
    })();
  }, [activeCategory]);
  useEffect(() => {
    setFilteredItems(
      items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, items]);
  return (
    <div className="p-4 bg-[#f3f3f3] min-h-screen">
      <NavBar title="In Room Dining" />
      <div className="w-full">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search for Dishes, Drinks..."
        />
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 py-3 mb-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              activeCategory?.id === cat.id
                ? "bg-[#005074] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {cat.display_name}
          </button>
        ))}
      </div>
      
      {loading ? (
        <div className="flex-1 flex items-center justify-center p-4">
          <Spinner size="w-16 h-16" color="border-[#005074]" />
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center text-gray-600 mt-4">No matching results</div>
      ) : (
        <div className="flex flex-col gap-4 items-center mb-28">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded shadow bg-white flex gap-4 items-center w-full max-w-2xl"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded"
                />
              )}

              <div className="flex flex-col flex-1 justify-between">
                <div className="overflow-hidden">
                  <p className="font-medium text-base">{item.name}</p>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <p className="font-medium text-base text-[#005074]">
                    AED {item.price}
                  </p>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="bg-[#005074] text-sm text-white px-3 py-1 rounded hover:bg-blue-900"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Popup */}
      {selectedItem && (
        <ItemDetailsPopup
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={addToCart}
        />
      )}

      {/* شريط السلة */}
      <div className="fixed bottom-0 left-2 right-2 bg-white shadow-lg rounded-t-2xl">
        <div className="flex justify-between items-center p-4 bg-[#005074] rounded-t-2xl">
          <div className="flex items-center gap-2">
            <span className="font-bold bg-white px-2 py-0.5 rounded-sm text-[#005074]">
              {totalItems}
            </span>
            <span className="text-white">View cart</span>
          </div>
          <div className="font-semibold text-white">
            AED {totalPrice.toFixed(2)}
          </div>
        </div>
        <div className="px-4 py-2 text-sm text-[#005074] leading-snug ">
          Prices are in AED and are inclusive of 10% service charges, 5% VAT &
          7% Municipality fee.
        </div>
      </div>
    </div>
  );
}
