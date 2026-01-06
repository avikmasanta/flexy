import { Gift, Tag, Percent, Clock, ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';

interface Promotion {
  id: string;
  title: string;
  description: string;
  discount: string;
  type: 'percentage' | 'fixed' | 'free_shipping' | 'buy_one_get_one';
  category: string;
  validUntil: Date;
  code?: string;
  image?: string;
  terms: string[];
}

interface PromotionsProps {
  promotions: Promotion[];
}

export default function Promotions({ promotions }: PromotionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [savedPromotions, setSavedPromotions] = useState<Set<string>>(new Set());

  const categories = ['all', ...Array.from(new Set(promotions.map(p => p.category)))];

  const filteredPromotions = selectedCategory === 'all'
    ? promotions
    : promotions.filter(p => p.category === selectedCategory);

  const toggleSave = (promotionId: string) => {
    const newSaved = new Set(savedPromotions);
    if (newSaved.has(promotionId)) {
      newSaved.delete(promotionId);
    } else {
      newSaved.add(promotionId);
    }
    setSavedPromotions(newSaved);
  };

  const getPromotionIcon = (type: string) => {
    switch (type) {
      case 'percentage':
        return <Percent className="w-6 h-6 text-green-600" />;
      case 'fixed':
        return <Tag className="w-6 h-6 text-blue-600" />;
      case 'free_shipping':
        return <ShoppingCart className="w-6 h-6 text-purple-600" />;
      case 'buy_one_get_one':
        return <Gift className="w-6 h-6 text-orange-600" />;
      default:
        return <Tag className="w-6 h-6 text-gray-600" />;
    }
  };

  const getPromotionColor = (type: string) => {
    switch (type) {
      case 'percentage':
        return 'from-green-500 to-emerald-500';
      case 'fixed':
        return 'from-blue-500 to-cyan-500';
      case 'free_shipping':
        return 'from-purple-500 to-pink-500';
      case 'buy_one_get_one':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getTimeRemaining = (validUntil: Date) => {
    const now = new Date();
    const diff = validUntil.getTime() - now.getTime();

    if (diff <= 0) return 'Expired';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Expires soon';
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    // You could add a toast notification here
  };

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl shadow-lg">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-1">Special Offers</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Exclusive deals and promotions just for you</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{promotions.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Active Offers</div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {category === 'all' ? 'All Offers' : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Promotions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPromotions.map((promotion) => (
          <div
            key={promotion.id}
            className="border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-gray-300 dark:hover:border-gray-600"
          >
            {/* Header */}
            <div className={`p-6 bg-gradient-to-r ${getPromotionColor(promotion.type)} text-white relative`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getPromotionIcon(promotion.type)}
                  <div>
                    <h3 className="text-xl font-bold">{promotion.discount}</h3>
                    <p className="text-white/90 text-sm">OFF</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSave(promotion.id)}
                  className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${savedPromotions.has(promotion.id) ? 'fill-current text-red-500' : 'text-white'}`}
                  />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {promotion.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {promotion.description}
              </p>

              {/* Code */}
              {promotion.code && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Promo Code:</span>
                    <code className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded font-mono text-sm font-bold text-gray-900 dark:text-white">
                      {promotion.code}
                    </code>
                    <button
                      onClick={() => copyCode(promotion.code!)}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              )}

              {/* Validity */}
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {getTimeRemaining(promotion.validUntil)}
                </span>
              </div>

              {/* Terms */}
              <div className="mb-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Terms & Conditions:</h5>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  {promotion.terms.map((term, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button className="btn-primary w-full">
                Shop Now →
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPromotions.length === 0 && (
        <div className="text-center py-12">
          <Gift className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            No promotions available
          </h3>
          <p className="text-gray-500 dark:text-gray-500">
            Check back later for new offers and deals
          </p>
        </div>
      )}

      {/* Newsletter Signup */}
      <div className="mt-10 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-200 dark:border-indigo-700">
        <div className="text-center">
          <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Never Miss a Deal!
          </h4>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Subscribe to get exclusive offers and early access to promotions
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="input-field flex-1"
            />
            <button className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}