import { Heart, ShoppingCart, X } from 'lucide-react';
import { SavedItem } from '../types/profile';

interface SavedItemsProps {
  items: SavedItem[];
}

export default function SavedItems({ items }: SavedItemsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-pink-100 p-2 rounded-lg">
            <Heart className="w-5 h-5 text-pink-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Saved Items</h2>
            <p className="text-sm text-gray-600">{items.length} items in your wishlist</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            <button className="absolute top-2 right-2 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-red-50 transition-colors duration-200">
              <X className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
            </button>

            <div className="aspect-square bg-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <div className="p-4">
              <div className="text-xs text-gray-500 mb-1">{item.category}</div>
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
                {item.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">
                  ₹{item.price.toFixed(2)}
                </span>
                <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
