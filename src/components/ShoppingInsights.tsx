import { DollarSign, ShoppingBag, TrendingUp, Package } from 'lucide-react';
import { OrderStats, CategorySpending, MonthlySpending } from '../types/profile';

interface ShoppingInsightsProps {
  stats: OrderStats;
  categorySpending: CategorySpending[];
  monthlySpending: MonthlySpending[];
}

export default function ShoppingInsights({ stats, categorySpending, monthlySpending }: ShoppingInsightsProps) {
  const maxMonthlyAmount = Math.max(...monthlySpending.map(m => m.amount));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Shopping Insights</h2>
        <p className="text-gray-600 dark:text-gray-300">Understand your shopping behavior and patterns</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 opacity-80" />
            <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-medium">
              All Time
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">
            ₹{stats.totalSpent.toLocaleString()}
          </div>
          <div className="text-blue-100 text-sm">Total Spent</div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <ShoppingBag className="w-8 h-8 opacity-80" />
            <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-medium">
              Lifetime
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">
            {stats.totalOrders}
          </div>
          <div className="text-emerald-100 text-sm">Total Orders</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-medium">
              Average
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">
            ₹{stats.averageOrderValue.toFixed(2)}
          </div>
          <div className="text-orange-100 text-sm">Per Order</div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-8 h-8 opacity-80" />
            <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-medium">
              Top Choice
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">
            {stats.mostOrderedCategory}
          </div>
          <div className="text-pink-100 text-sm">Favorite Category</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <div className="space-y-4">
            {categorySpending.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{cat.category}</span>
                  <span className="text-sm font-semibold text-gray-900">
                    ₹{cat.amount.toLocaleString()} ({cat.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Spending Trend</h3>
          <div className="flex items-end justify-between h-48 gap-3">
            {monthlySpending.map((month) => (
              <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full bg-gray-100 rounded-t-lg overflow-hidden flex items-end" style={{ height: '160px' }}>
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                    style={{ height: `${(month.amount / maxMonthlyAmount) * 100}%` }}
                  />
                </div>
                <div className="text-xs font-medium text-gray-600">{month.month}</div>
                <div className="text-xs font-semibold text-gray-900">
                  ₹{(month.amount / 1000).toFixed(1)}k
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
