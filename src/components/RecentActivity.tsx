import { Activity, ShoppingCart, Heart, Star, Gift, Trophy, CreditCard } from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'purchase' | 'wishlist' | 'review' | 'reward' | 'achievement' | 'payment';
  title: string;
  description: string;
  timestamp: Date;
  amount?: number;
  points?: number;
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return <ShoppingCart className="w-5 h-5 text-green-600" />;
      case 'wishlist':
        return <Heart className="w-5 h-5 text-red-600" />;
      case 'review':
        return <Star className="w-5 h-5 text-yellow-600" />;
      case 'reward':
        return <Gift className="w-5 h-5 text-purple-600" />;
      case 'achievement':
        return <Trophy className="w-5 h-5 text-orange-600" />;
      case 'payment':
        return <CreditCard className="w-5 h-5 text-blue-600" />;
      default:
        return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'purchase':
        return 'border-green-200 bg-green-50 dark:bg-green-900/20';
      case 'wishlist':
        return 'border-red-200 bg-red-50 dark:bg-red-900/20';
      case 'review':
        return 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20';
      case 'reward':
        return 'border-purple-200 bg-purple-50 dark:bg-purple-900/20';
      case 'achievement':
        return 'border-orange-200 bg-orange-50 dark:bg-orange-900/20';
      case 'payment':
        return 'border-blue-200 bg-blue-50 dark:bg-blue-900/20';
      default:
        return 'border-gray-200 bg-gray-50 dark:bg-gray-700/50';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-1">Recent Activity</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Your latest actions and interactions</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{activities.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Activities</div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="space-y-4">
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <Activity className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No recent activity
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Your recent activities will appear here
            </p>
          </div>
        ) : (
          activities.map((activity, index) => (
            <div
              key={activity.id}
              className={`border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                getActivityColor(activity.type)
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg mb-1">
                        {activity.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        {activity.description}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500 dark:text-gray-400">
                          {formatTimeAgo(activity.timestamp)}
                        </span>

                        {activity.amount && (
                          <span className="font-semibold text-green-600 dark:text-green-400">
                            ₹{activity.amount.toFixed(2)}
                          </span>
                        )}

                        {activity.points && (
                          <span className="font-semibold text-purple-600 dark:text-purple-400">
                            +{activity.points} points
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {activities.length > 0 && (
        <div className="mt-8 text-center">
          <button className="btn-secondary">
            View All Activity →
          </button>
        </div>
      )}
    </div>
  );
}