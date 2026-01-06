import { Sparkles, Heart, ShoppingCart } from 'lucide-react';
import { SavedItem } from '../types/profile';

interface RecommendationsProps {
  items: SavedItem[];
}

export default function Recommendations({ items }: RecommendationsProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
            <p className="text-sm text-gray-600">Based on your shopping history</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-300"
          >
            <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
              Recommended
            </div>

            <button className="absolute top-2 right-2 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-pink-50 transition-colors duration-200">
              <Heart className="w-4 h-4 text-gray-600 hover:text-pink-600" />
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
                <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200 shadow-sm">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-3 px-4 bg-white border-2 border-blue-200 rounded-lg text-blue-600 font-medium hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200">
        View More Recommendations
      </button>
    </div>
  );
}
