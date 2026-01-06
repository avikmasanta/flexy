import { useState } from 'react';
import { MapPin, Bell, Heart, Truck, Zap, Calendar } from 'lucide-react';
import { DeliveryPreference, NotificationSettings } from '../types/profile';

interface PreferencesProps {
  deliveryPreference: DeliveryPreference;
  notificationSettings: NotificationSettings;
  favoriteCategories: string[];
}

const deliveryTypes = [
  { type: 'standard' as const, icon: Truck, label: 'Standard', desc: '5-7 business days' },
  { type: 'express' as const, icon: Zap, label: 'Express', desc: '2-3 business days' },
  { type: 'scheduled' as const, icon: Calendar, label: 'Scheduled', desc: 'Choose delivery date' },
];

const allCategories = [
  'Electronics',
  'Fashion',
  'Home & Garden',
  'Books',
  'Sports',
  'Beauty',
  'Toys',
  'Automotive',
];

export default function Preferences({
  deliveryPreference,
  notificationSettings,
  favoriteCategories: initialFavorites,
}: PreferencesProps) {
  const [selectedDelivery, setSelectedDelivery] = useState(deliveryPreference.type);
  const [notifications, setNotifications] = useState(notificationSettings);
  const [favorites, setFavorites] = useState(initialFavorites);

  const toggleCategory = (category: string) => {
    setFavorites((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preferences</h2>
        <p className="text-gray-600">Customize your shopping experience</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Truck className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Delivery Preferences</h3>
        </div>

        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {deliveryTypes.map((delivery) => {
              const Icon = delivery.icon;
              return (
                <button
                  key={delivery.type}
                  onClick={() => setSelectedDelivery(delivery.type)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedDelivery === delivery.type
                      ? 'border-blue-500 bg-blue-50 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 mb-2 ${
                      selectedDelivery === delivery.type ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">{delivery.label}</div>
                    <div className="text-sm text-gray-600">{delivery.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-gray-900 mb-1">Default Address</div>
                <div className="text-gray-600">{deliveryPreference.address}</div>
                {deliveryPreference.instructions && (
                  <div className="text-gray-500 mt-1 italic">
                    {deliveryPreference.instructions}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-pink-100 p-2 rounded-lg">
            <Heart className="w-5 h-5 text-pink-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Favorite Categories</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {allCategories.map((category) => (
            <button
              key={category}
              onClick={() => toggleCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                favorites.includes(category)
                  ? 'bg-pink-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <Bell className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
        </div>

        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <label
              key={key}
              className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors duration-200"
            >
              <div>
                <div className="font-medium text-gray-900">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {key === 'orderUpdates' && 'Get updates about your order status'}
                  {key === 'promotions' && 'Receive exclusive deals and discounts'}
                  {key === 'recommendations' && 'Get personalized product suggestions'}
                  {key === 'newsletter' && 'Monthly newsletter with trends and tips'}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    [key]: !value,
                  }))
                }
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  value ? 'bg-green-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    value ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          ))}
        </div>
      </div>

      <button className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors duration-200">
        Save Preferences
      </button>
    </div>
  );
}
