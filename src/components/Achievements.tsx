import { Trophy, Lock, Star } from 'lucide-react';
import { Achievement } from '../types/profile';

interface AchievementsProps {
  achievements: Achievement[];
}

export default function Achievements({ achievements }: AchievementsProps) {
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
          <Trophy className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Achievements</h2>
          <p className="text-gray-600 dark:text-gray-300">{unlockedCount} of {totalCount} unlocked</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`relative p-4 rounded-lg border-2 transition-all ${
              achievement.unlocked
                ? 'border-yellow-200 bg-yellow-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`text-3xl mb-2 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                {achievement.icon}
              </div>
              <h3 className={`font-medium text-sm mb-1 ${
                achievement.unlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
              }`}>
                {achievement.title}
              </h3>
              <p className={`text-xs ${
                achievement.unlocked ? 'text-gray-600 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'
              }`}>
                {achievement.description}
              </p>

              {/* Progress bar for incomplete achievements */}
              {achievement.progress !== undefined && achievement.maxProgress && !achievement.unlocked && (
                <div className="w-full mt-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{achievement.progress}</span>
                    <span>{achievement.maxProgress}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-yellow-400 h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: `${(achievement.progress / achievement.maxProgress) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Lock icon for locked achievements */}
              {!achievement.unlocked && !achievement.progress && (
                <div className="absolute top-2 right-2">
                  <Lock className="h-4 w-4 text-gray-400" />
                </div>
              )}

              {/* Star for unlocked achievements */}
              {achievement.unlocked && (
                <div className="absolute top-2 right-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                </div>
              )}
            </div>

            {/* Unlocked date */}
            {achievement.unlocked && achievement.unlockedDate && (
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-xs text-gray-500 text-center">
                  Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Progress summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Overall Progress</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {Math.round((unlockedCount / totalCount) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}