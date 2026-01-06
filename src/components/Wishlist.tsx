import { Heart, ShoppingCart, Star, Trash2, Eye, Share2, Filter } from 'lucide-react';
import { useState } from 'react';

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  discount?: number;
  brand: string;
  addedDate: Date;
  description: string;
}

interface WishlistProps {
  wishlistItems: WishlistItem[];
}

export default function Wishlist({ wishlistItems }: WishlistProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'rating' | 'name'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['all', ...Array.from(new Set(wishlistItems.map(item => item.category)))];

  const sortedItems = [...wishlistItems].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return b.addedDate.getTime() - a.addedDate.getTime();
      case 'price':
        return a.price - b.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const filteredItems = selectedCategory === 'all'
    ? sortedItems
    : sortedItems.filter(item => item.category === selectedCategory);

  const removeFromWishlist = (itemId: string) => {
    // This would typically update the wishlist state
    console.log('Remove item:', itemId);
  };

  const addToCart = (item: WishlistItem) => {
    // This would typically add to cart
    console.log('Add to cart:', item.id);
  };

  const shareItem = (item: WishlistItem) => {
    if (navigator.share) {
      navigator.share({
        title: item.name,
        text: `Check out this ${item.name} from ${item.brand}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${item.name} - ${window.location.href}`);
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-1">My Wishlist</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Your saved items and favorites</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{wishlistItems.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Saved Items</div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {category === 'all' ? 'All Items' : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Sort and View Controls */}
        <div className="flex gap-2 ml-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input-field"
          >
            <option value="date">Recently Added</option>
            <option value="price">Price: Low to High</option>
            <option value="rating">Highest Rated</option>
            <option value="name">Name A-Z</option>
          </select>

          <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-red-500 text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              <Filter className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-red-500 text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Wishlist Items */}
      {filteredItems.length > 0 ? (
        <div className={viewMode === 'grid'
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4"
        }>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              {/* Image */}
              <div className={`${viewMode === 'list' ? 'w-32 h-32' : 'aspect-square'} relative overflow-hidden`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.discount && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                    -{item.discount}%
                  </div>
                )}
                {!item.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-bold">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{item.brand}</p>
                  </div>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{item.rating}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">({item.reviewCount})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    ₹{item.price.toLocaleString()}
                  </span>
                  {item.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      ₹{item.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                  {item.description}
                </p>

                {/* Added Date */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  Added {formatDate(item.addedDate)}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(item)}
                    disabled={!item.inStock}
                    className={`flex-1 btn-primary text-sm py-2 ${
                      !item.inStock ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 inline mr-1" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => shareItem(item)}
                    className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            Your wishlist is empty
          </h3>
          <p className="text-gray-500 dark:text-gray-500 mb-6">
            Start browsing and save items you love for later
          </p>
          <button className="btn-primary">
            Start Shopping →
          </button>
        </div>
      )}

      {/* Wishlist Stats */}
      {wishlistItems.length > 0 && (
        <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl border border-red-200 dark:border-red-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {wishlistItems.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Items</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{wishlistItems.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Value</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {wishlistItems.filter(item => item.inStock).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">In Stock</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(wishlistItems.reduce((sum, item) => sum + item.rating, 0) / wishlistItems.length * 10) / 10}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Avg Rating</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}