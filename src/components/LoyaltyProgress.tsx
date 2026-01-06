import React from 'react';
import { Crown, Star, Zap, Gem } from 'lucide-react';
import { LoyaltyMilestone } from '../types/profile';

interface LoyaltyProgressProps {
  currentTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  currentPoints: number;
  milestones: LoyaltyMilestone[];
}

const tierIcons = {
  bronze: Star,
  silver: Zap,
  gold: Crown,
  platinum: Gem,
};

const tierColors = {
  bronze: 'text-amber-600 bg-amber-100',
  silver: 'text-gray-600 bg-gray-100',
  gold: 'text-yellow-600 bg-yellow-100',
  platinum: 'text-purple-600 bg-purple-100',
};

export default function LoyaltyProgress({
  currentTier,
  currentPoints,
  milestones
}: LoyaltyProgressProps) {
  const currentMilestone = milestones.find(m => m.current) || milestones[0];
  const nextMilestone = milestones.find(m => m.pointsRequired > currentPoints);

  const progressToNext = nextMilestone
    ? ((currentPoints - currentMilestone.pointsRequired) /
       (nextMilestone.pointsRequired - currentMilestone.pointsRequired)) * 100
    : 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${tierColors[currentTier]}`}>
          {React.createElement(tierIcons[currentTier], { className: 'h-6 w-6' })}
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Loyalty Program</h2>
          <p className="text-gray-600 dark:text-gray-300 capitalize">{currentTier} Member • {currentPoints} points</p>
        </div>
      </div>

      {/* Current tier benefits */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-900 dark:text-white mb-3">Your Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {currentMilestone.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></div>
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Progress to next tier */}
      {nextMilestone && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Progress to {nextMilestone.tier}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {currentPoints - currentMilestone.pointsRequired} / {nextMilestone.pointsRequired - currentMilestone.pointsRequired} points
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressToNext, 100)}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {nextMilestone.pointsRequired - currentPoints} points to go
          </p>
        </div>
      )}

      {/* All tiers overview */}
      <div>
        <h3 className="font-medium text-gray-900 dark:text-white mb-4">Tier Overview</h3>
        <div className="space-y-3">
          {milestones.map((milestone, index) => {
            const Icon = tierIcons[milestone.tier];
            const isCurrent = milestone.current;
            const isPast = milestones.findIndex(m => m.current) > index;

            return (
              <div
                key={milestone.tier}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  isCurrent
                    ? 'border-yellow-200 bg-yellow-50'
                    : isPast
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className={`p-2 rounded-lg ${tierColors[milestone.tier]}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium capitalize ${
                      isCurrent ? 'text-yellow-800' : isPast ? 'text-green-800' : 'text-gray-600'
                    }`}>
                      {milestone.tier}
                    </span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 bg-yellow-200 text-yellow-800 text-xs font-medium rounded-full">
                        Current
                      </span>
                    )}
                    {isPast && (
                      <span className="px-2 py-0.5 bg-green-200 text-green-800 text-xs font-medium rounded-full">
                        Achieved
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {milestone.pointsRequired.toLocaleString()} points required
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Points breakdown */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">How to Earn Points</h4>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex justify-between">
            <span>Per $1 spent</span>
            <span className="font-medium">1 point</span>
          </div>
          <div className="flex justify-between">
            <span>Write a review</span>
            <span className="font-medium">50 points</span>
          </div>
          <div className="flex justify-between">
            <span>Refer a friend</span>
            <span className="font-medium">100 points</span>
          </div>
          <div className="flex justify-between">
            <span>Birthday bonus</span>
            <span className="font-medium">500 points</span>
          </div>
        </div>
      </div>
    </div>
  );
}