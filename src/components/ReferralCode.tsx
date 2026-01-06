import { useState } from 'react';
import { Gift, Copy, Share2, DollarSign, Users } from 'lucide-react';
import { ReferralCode } from '../types/profile';

interface ReferralCodeProps {
  referralCode: ReferralCode;
  referralsCount: number;
  referralEarnings: number;
}

export default function ReferralCodeComponent({
  referralCode,
  referralsCount,
  referralEarnings,
}: ReferralCodeProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralCode.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const shareReferral = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join me on this amazing shopping platform!',
        text: `Use my referral code ${referralCode.code} to get ${referralCode.discount}% off your first order!`,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
          <Gift className="h-6 w-6 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Referral Program</h2>
          <p className="text-gray-600 dark:text-gray-300">Share your code and earn rewards</p>
        </div>
      </div>

      {/* Referral Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Users className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Referrals</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{referralsCount}</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Earnings</span>
          </div>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{referralEarnings.toFixed(2)}</p>
        </div>
      </div>

      {/* Referral Code */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Your Referral Code</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">{referralCode.code}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{referralCode.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={copyToClipboard}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Copy code"
            >
              <Copy className="h-5 w-5" />
            </button>
            <button
              onClick={shareReferral}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Share code"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {copied && (
        <div className="text-center text-sm text-green-600 dark:text-green-400 font-medium mb-4">
          Code copied to clipboard!
        </div>
      )}

      {/* How it works */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h3 className="font-medium text-gray-900 dark:text-white mb-3">How it works</h3>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex items-start gap-2">
            <span className="flex-shrink-0 w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium">1</span>
            <span>Share your referral code with friends and family</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="flex-shrink-0 w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium">2</span>
            <span>When they sign up and make their first purchase, you both get {referralCode.discount}% off</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="flex-shrink-0 w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium">3</span>
            <span>Earn rewards for each successful referral</span>
          </div>
        </div>
      </div>
    </div>
  );
}