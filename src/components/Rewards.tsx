import { useState } from 'react';
import {
  Coins,
  Gift,
  Gamepad2,
  Ticket,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import {
  SuperCoins,
  ScratchCard,
  Game,
  Coupon,
} from '../types/profile';

interface RewardsProps {
  superCoins: SuperCoins;
  scratchCards: ScratchCard[];
  games: Game[];
  coupons: Coupon[];
}

export default function Rewards({
  superCoins,
  scratchCards,
  games,
  coupons,
}: RewardsProps) {
  const [gameResult, setGameResult] = useState<{
    type: 'coins' | 'coupon';
    value: number;
    description: string;
  } | null>(null);
  const [showBalance, setShowBalance] = useState(true);
  const [scratchingCard, setScratchingCard] = useState<string | null>(null);

  const handleScratchCard = (cardId: string) => {
    setScratchingCard(cardId);
    
    // Simulate scratching animation for 2 seconds
    setTimeout(() => {
      const rewards = [
        { type: 'coins' as const, value: 50, description: '50 SuperCoins' },
        { type: 'coins' as const, value: 100, description: '100 SuperCoins' },
        { type: 'coupon' as const, value: 15, description: '15% off coupon' },
        { type: 'coupon' as const, value: 20, description: '20% off coupon' },
      ];
      const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
      setGameResult(randomReward);
      setScratchingCard(null);
    }, 2000);
  };

  const handlePlayGame = (game: Game) => {
    if (game.playsToday >= game.maxPlays) return;

    // Simulate playing the game
    const randomReward = game.rewards[Math.floor(Math.random() * game.rewards.length)];
    setGameResult({
      type: randomReward.type,
      value: randomReward.value,
      description: randomReward.description,
    });
  };

  const activeCoupons = coupons.filter(coupon => !coupon.used);

  return (
    <div className="card p-8 space-y-10">
      {/* Header */}
      <div className="text-center relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-gradient mb-3">
            🎉 Rewards Center
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Earn SuperCoins, play games, and unlock amazing rewards!
          </p>
        </div>
      </div>

      {/* SuperCoins Balance */}
      <div className="gradient-primary rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Coins className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold">SuperCoins</h2>
          </div>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110"
          >
            {showBalance ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-4xl font-bold mb-1">
              {showBalance ? superCoins.balance.toLocaleString() : '••••'}
            </div>
            <div className="text-white/80 font-medium">Current Balance</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-4xl font-bold text-green-200 mb-1">
              +{superCoins.earned.toLocaleString()}
            </div>
            <div className="text-white/80 font-medium">Total Earned</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-4xl font-bold text-red-200 mb-1">
              -{superCoins.spent.toLocaleString()}
            </div>
            <div className="text-white/80 font-medium">Total Spent</div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="border-t border-white/20 pt-4">
          <h3 className="font-semibold mb-3">Recent Activity</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {superCoins.history.slice(0, 3).map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    transaction.type === 'earned' ? 'bg-green-300' : 'bg-red-300'
                  }`} />
                  <span>{transaction.description}</span>
                </div>
                <span className={`font-medium ${
                  transaction.type === 'earned' ? 'text-green-200' : 'text-red-200'
                }`}>
                  {transaction.type === 'earned' ? '+' : '-'}{transaction.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scratch Cards */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
            <Gift className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient">Scratch Cards</h2>
            <p className="text-gray-600 dark:text-gray-300">Try your luck and win amazing rewards!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scratchCards.map((card) => (
            <div
              key={card.id}
              className={`card p-6 transition-all duration-300 cursor-pointer bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-indigo-900/20 ${
                scratchingCard === card.id
                  ? 'border-purple-400 shadow-2xl animate-bounce scale-105'
                  : 'hover:scale-105'
              }`}
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3 relative">
                  🎫
                  {scratchingCard === card.id && (
                    <div className="absolute inset-0 flex items-center justify-center animate-pulse">
                      <Sparkles className="w-10 h-10 text-yellow-400 animate-spin" />
                    </div>
                  )}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{card.description}</p>
              </div>

              {card.scratched ? (
                <div className="text-center">
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl p-4 mb-4 border border-green-200 dark:border-green-700">
                    <div className="text-xl font-bold text-green-600 dark:text-green-400 mb-1">
                      {card.reward?.description}
                    </div>
                    <div className="text-sm text-green-600 dark:text-green-400">🎉 Congratulations!</div>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">Already scratched</span>
                </div>
              ) : (
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-4 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded-lg border border-yellow-200 dark:border-yellow-700">
                    <Coins className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    <span className="font-bold text-yellow-700 dark:text-yellow-300">{card.cost} coins</span>
                  </div>
                  <button
                    onClick={() => handleScratchCard(card.id)}
                    disabled={scratchingCard === card.id}
                    className={`w-full font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 ${
                      scratchingCard === card.id
                        ? 'bg-purple-500 animate-pulse cursor-not-allowed shadow-purple-500/50'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-1'
                    }`}
                  >
                    {scratchingCard === card.id ? 'Scratching...' : 'Scratch Now ✨'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Games */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Gamepad2 className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Fun Games</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((game) => (
            <div
              key={game.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 bg-white dark:bg-gray-800"
            >
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">
                  {game.type === 'spin_wheel' && '🎡'}
                  {game.type === 'memory_match' && '🧠'}
                  {game.type === 'quiz' && '❓'}
                  {game.type === 'slot_machine' && '🎰'}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{game.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{game.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center gap-1">
                  <Coins className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium">{game.cost} coins per play</span>
                </div>

                <div className="text-center text-sm text-gray-600 dark:text-gray-300">
                  {game.playsToday}/{game.maxPlays} plays today
                </div>

                <button
                  onClick={() => handlePlayGame(game)}
                  disabled={game.playsToday >= game.maxPlays}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:cursor-not-allowed"
                >
                  {game.playsToday >= game.maxPlays ? 'Daily Limit Reached' : 'Play Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Coupons */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Ticket className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Coupons</h2>
        </div>

        {activeCoupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCoupons.map((coupon) => (
              <div
                key={coupon.id}
                className="border-2 border-dashed border-green-300 dark:border-green-600 rounded-lg p-4 bg-green-50 dark:bg-green-900/20"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-green-600" />
                    <span className="font-bold text-green-700 dark:text-green-300">
                      {coupon.discount}{coupon.discountType === 'percentage' ? '%' : '₹'} OFF
                    </span>
                  </div>
                  <span className="text-xs bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                    {coupon.code}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {coupon.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  {coupon.description}
                </p>

                {coupon.minPurchase && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Min. purchase: ₹{coupon.minPurchase}
                  </p>
                )}

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Expires: {new Date(coupon.expiryDate).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Ticket className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No active coupons</p>
            <p className="text-sm">Play games or scratch cards to earn coupons!</p>
          </div>
        )}
      </div>

      {/* Game Result Modal */}
      {gameResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-sm mx-4 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Congratulations!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              You won: <span className="font-bold text-green-600 dark:text-green-400">
                {gameResult.description}
              </span>
            </p>
            <button
              onClick={() => setGameResult(null)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Claim Reward
            </button>
          </div>
        </div>
      )}
    </div>
  );
}