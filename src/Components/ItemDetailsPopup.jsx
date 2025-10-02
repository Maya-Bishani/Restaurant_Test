import { useState } from "react";
import { IoClose } from "react-icons/io5";
export default function ItemDetailsPopup({ item, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const extrasPrice = selectedExtras.reduce((acc, id) => {
    const extra = item.extrasWithOptions.find((e) => e.id === id);
    return extra ? acc + extra.price : acc;
  }, 0);
  
  const totalPrice = (item.price + extrasPrice) * quantity;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
      <div className="bg-white rounded-lg shadow-lg p-4 z-10 w-80 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-center relative">
          {item.image && (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-[#005074] bg-white rounded-full p-1 border border-[#005074]"
          >
            <IoClose size={20} />
          </button>
        </div>

        <h2 className="text-lg font-bold mt-3 mb-2">{item.name}</h2>
        <p className="text-sm mb-4">{item.description}</p>

        {/* السعر والعداد */}
        <div className="flex justify-between items-center mb-4 text-[#005074]">
          <p className="font-semibold text-left text-[#005074]">AED {item.price}</p>
          <div className="flex items-center gap-2 border border-[#005074] rounded px-2 py-0 text-xl">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-1 text-[#005074]"
            >
              -
            </button>
            <span className="text-[#005074]">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-1 text-[#005074]"
            >
              +
            </button>
          </div>
        </div>
    <button
       onClick={() => {
       onAddToCart(item, quantity); 
       onClose(); 
    }}
      className="text-white py-2 rounded flex justify-between items-center bg-[#005074] px-2 w-full "
    >
      Add to Cart
     <p className="text-white">AED {totalPrice.toFixed(2)}</p>

    </button>
  </div>
</div>
  );
}
