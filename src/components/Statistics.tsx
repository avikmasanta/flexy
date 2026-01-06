// import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

// interface StatCard {
//   id: string;
//   title: string;
//   value: string | number;
//   change: number;
//   changeLabel: string;
//   icon: React.ComponentType<{ className?: string }>;
//   color: string;
// }

// interface StatisticsProps {
//   stats: StatCard[];
//   monthlyData: {
//     month: string;
//     orders: number;
//     spending: number;
//     points: number;
//   }[];
// }

// export default function Statistics({ stats, monthlyData }: StatisticsProps) {
//   const getChangeColor = (change: number) => {
//     if (change > 0) return 'text-green-600 dark:text-green-400';
//     if (change < 0) return 'text-red-600 dark:text-red-400';
//     return 'text-gray-600 dark:text-gray-400';
//   };

//   const getChangeIcon = (change: number) => {
//     if (change > 0) return '↗️';
//     if (change < 0) return '↘️';
//     return '→';
//   };

//   return (
//     <div className="card p-8">
//       <div className="flex items-center justify-between mb-8">
//         <div className="flex items-center gap-4">
//           <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl shadow-lg">
//             <BarChart3 className="w-8 h-8 text-white" />
//           </div>
//           <div>
//             <h2 className="text-3xl font-bold text-gradient mb-1">Statistics & Analytics</h2>
//             <p className="text-gray-600 dark:text-gray-300 text-lg">Track your shopping patterns and achievements</p>
//           </div>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
//         {stats.map((stat) => (
//           <div
//             key={stat.id}
//             className="bg-white dark:bg-gray-800 rounded-xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
//           >
//             <div className="flex items-center justify-between mb-4">
//               <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} shadow-md`}>
//                 <stat.icon className="w-6 h-6 text-white" />
//               </div>
//               <div className={`text-sm font-semibold ${getChangeColor(stat.change)}`}>
//                 {getChangeIcon(stat.change)} {Math.abs(stat.change)}%
//               </div>
//             </div>

//             <div className="space-y-1">
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
//                 {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 font-medium">{stat.title}</p>
//               <p className="text-sm text-gray-500 dark:text-gray-400">{stat.changeLabel}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Monthly Trends */}
//       <div className="mb-8">
//         <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Monthly Trends</h3>
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {monthlyData.slice(-3).map((month, index) => (
//             <div
//               key={month.month}
//               className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600"
//               style={{ animationDelay: `${index * 150}ms` }}
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <h4 className="font-bold text-gray-900 dark:text-white">{month.month}</h4>
//                 <Calendar className="w-5 h-5 text-gray-400" />
//               </div>

//               <div className="space-y-3">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 dark:text-gray-300">Orders</span>
//                   <span className="font-bold text-gray-900 dark:text-white">{month.orders}</span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 dark:text-gray-300">Spending</span>
//                   <span className="font-bold text-green-600 dark:text-green-400">₹{month.spending.toLocaleString()}</span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 dark:text-gray-300">Points Earned</span>
//                   <span className="font-bold text-purple-600 dark:text-purple-400">{month.points.toLocaleString()}</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Insights */}
//       <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-indigo-200 dark:border-indigo-700">
//         <div className="flex items-center gap-3 mb-4">
//           <TrendingUp className="w-6 h-6 text-indigo-600" />
//           <h3 className="text-xl font-bold text-gray-900 dark:text-white">Key Insights</h3>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="space-y-4">
//             <div className="flex items-start gap-3">
//               <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
//               <div>
//                 <p className="text-gray-700 dark:text-gray-300 font-medium">Top Spending Category</p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">Electronics - 45% of total spending</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
//               <div>
//                 <p className="text-gray-700 dark:text-gray-300 font-medium">Average Order Value</p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">₹2,450 - 15% higher than last month</p>
//               </div>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <div className="flex items-start gap-3">
//               <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
//               <div>
//                 <p className="text-gray-700 dark:text-gray-300 font-medium">Loyalty Progress</p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">850 points to next tier upgrade</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
//               <div>
//                 <p className="text-gray-700 dark:text-gray-300 font-medium">Savings This Month</p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">₹1,250 saved through offers and rewards</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Export Button */}
//       <div className="mt-8 text-center">
//         <button className="btn-secondary">
//           Export Report →
//         </button>
//       </div>
//     </div>
//   );
// }