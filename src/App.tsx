import ProfileHeader from './components/ProfileHeader';
import ShoppingInsights from './components/ShoppingInsights';
import OrderHistory from './components/OrderHistory';
import Preferences from './components/Preferences';
import SavedItems from './components/SavedItems';
import Recommendations from './components/Recommendations';
import ReferralCode from './components/ReferralCode';
import Achievements from './components/Achievements';
import LoyaltyProgress from './components/LoyaltyProgress';
import Rewards from './components/Rewards';
import Notifications from './components/Notifications';
import RecentActivity from './components/RecentActivity';
import HelpSupport from './components/HelpSupport';
import Promotions from './components/Promotions';
import Wishlist from './components/Wishlist';
import Reviews from './components/Reviews';

import {
  mockUser,
  mockOrderStats,
  mockCategorySpending,
  mockMonthlySpending,
  mockOrders,
  mockSavedItems,
  mockRecommendations,
  mockDeliveryPreference,
  mockNotificationSettings,
  favoriteCategories,
  mockReferralCode,
  mockAchievements,
  mockLoyaltyMilestones,
  mockSuperCoins,
  mockScratchCards,
  mockGames,
  mockCoupons,
  mockNotifications,
  mockRecentActivity,
  mockHelpSupport,
  mockPromotions,
  mockWishlistItems,
  mockReviews,
} from './data/mockData';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <ProfileHeader user={mockUser} />
        </div>

        <div className="space-y-12">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2">
              <ShoppingInsights
                stats={mockOrderStats}
                categorySpending={mockCategorySpending}
                monthlySpending={mockMonthlySpending}
              />
            </div>
            <div className="xl:col-span-1">
              <ReferralCode
                referralCode={mockReferralCode}
                referralsCount={mockUser.referralsCount}
                referralEarnings={mockUser.referralEarnings}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Achievements achievements={mockAchievements} />
            <LoyaltyProgress
              currentTier={mockUser.loyaltyTier}
              currentPoints={mockUser.loyaltyPoints}
              milestones={mockLoyaltyMilestones}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3">
              <OrderHistory orders={mockOrders} />
            </div>
            <div className="xl:col-span-1">
              <Preferences
                deliveryPreference={mockDeliveryPreference}
                notificationSettings={mockNotificationSettings}
                favoriteCategories={favoriteCategories}
              />
            </div>
          </div>

          <SavedItems items={mockSavedItems} />
          <Recommendations items={mockRecommendations} />

          <Rewards
            superCoins={mockSuperCoins}
            scratchCards={mockScratchCards}
            games={mockGames}
            coupons={mockCoupons}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <Notifications notifications={mockNotifications} />
            <RecentActivity activities={mockRecentActivity} />
          </div>

          <div className="grid grid-cols-1 gap-8">
            <HelpSupport faqs={mockHelpSupport.faqs} />
          </div>

          <Promotions promotions={mockPromotions} />
          <Wishlist wishlistItems={mockWishlistItems} />
          <Reviews reviews={mockReviews} />
        </div>
      </div>
    </div>
  );
}

export default App;
