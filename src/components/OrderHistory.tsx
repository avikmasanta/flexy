import { Package, CheckCircle, Truck, Clock, XCircle, Calendar } from 'lucide-react';
import { Order } from '../types/profile';

interface OrderHistoryProps {
  orders: Order[];
}

const statusConfig = {
  delivered: {
    icon: CheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    label: 'Delivered',
  },
  shipped: {
    icon: Truck,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    label: 'Shipped',
  },
  processing: {
    icon: Clock,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    label: 'Processing',
  },
  cancelled: {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    label: 'Cancelled',
  },
  upcoming: {
    icon: Calendar,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    label: 'Upcoming',
  },
};

export default function OrderHistory({ orders }: OrderHistoryProps) {
  const upcomingOrders = orders.filter(order => order.status === 'upcoming');
  const recentOrders = orders.filter(order => order.status !== 'upcoming');

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
            <Package className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-1">Order Tracking</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Track your upcoming and recent orders</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Orders</div>
        </div>
      </div>

      {/* Upcoming Orders Section */}
      {upcomingOrders.length > 0 && (
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gradient">Upcoming Orders</h3>
              <p className="text-gray-600 dark:text-gray-300">Orders scheduled for delivery</p>
            </div>
            <span className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-600 dark:text-purple-400 px-4 py-2 rounded-full text-sm font-bold border border-purple-200 dark:border-purple-700">
              {upcomingOrders.length}
            </span>
          </div>

          <div className="space-y-4">
            {upcomingOrders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon;

              return (
                <div
                  key={order.id}
                  className="border-2 border-purple-200 dark:border-purple-700 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10 hover:shadow-purple-500/10"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className={`${statusConfig[order.status].bg} p-3 rounded-lg`}>
                        <StatusIcon className={`w-5 h-5 ${statusConfig[order.status].color}`} />
                      </div>

                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-semibold text-gray-900 dark:text-white">{order.id}</span>
                          <span className={`${statusConfig[order.status].bg} ${statusConfig[order.status].color} px-2.5 py-0.5 rounded-full text-xs font-medium`}>
                            {statusConfig[order.status].label}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          Scheduled for: {new Date(order.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                          {' • '}
                          {order.items} {order.items === 1 ? 'item' : 'items'}
                        </div>
                        <div className="text-xs text-purple-600 dark:text-purple-400 mt-1 font-medium">
                          Estimated delivery: {new Date(new Date(order.date).getTime() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="text-right sm:text-left">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">
                        ₹{order.total.toFixed(2)}
                      </div>
                      <button className="mt-2 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium">
                        Track Order →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Orders Section */}
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-md">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gradient">Recent Orders</h3>
            <p className="text-gray-600 dark:text-gray-300">Your order history and status updates</p>
          </div>
          <span className="bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-bold border border-blue-200 dark:border-blue-700">
            {recentOrders.length}
          </span>
        </div>

        <div className="space-y-4">
        {recentOrders.map((order) => {
          const StatusIcon = statusConfig[order.status].icon;

          return (
            <div
              key={order.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200 cursor-pointer bg-white dark:bg-gray-800"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className={`${statusConfig[order.status].bg} p-3 rounded-lg`}>
                    <StatusIcon className={`w-5 h-5 ${statusConfig[order.status].color}`} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-gray-900 dark:text-white">{order.id}</span>
                      <span className={`${statusConfig[order.status].bg} ${statusConfig[order.status].color} px-2.5 py-0.5 rounded-full text-xs font-medium`}>
                        {statusConfig[order.status].label}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {new Date(order.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {' • '}
                      {order.items} {order.items === 1 ? 'item' : 'items'}
                    </div>
                  </div>
                </div>

                <div className="text-right sm:text-left">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    ₹{order.total.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button className="btn-secondary">
          View All Orders →
        </button>
      </div>
    </div>
    </div>
  );
}
