import { useState, useRef } from 'react';
import { Award, Calendar, Camera } from 'lucide-react';
import { User } from '../types/profile';
import ThemeToggle from './ThemeToggle';

interface ProfileHeaderProps {
  user: User;
}

const loyaltyColors = {
  bronze: 'from-orange-600 to-orange-800',
  silver: 'from-gray-400 to-gray-600',
  gold: 'from-yellow-500 to-yellow-700',
  platinum: 'from-cyan-400 to-blue-600',
};

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  const memberDuration = new Date().getFullYear() - new Date(user.memberSince).getFullYear();
  const [avatarPreview, setAvatarPreview] = useState<string>(user.avatar);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      setIsUploading(true);

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatarPreview(result);
        setIsUploading(false);
        // In a real app, you would upload to a server here
        // For now, we'll just update the preview
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="card p-8 mb-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-400/20 to-teal-400/20 rounded-full translate-y-12 -translate-x-12"></div>

      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-8 relative z-10">
        <div className="relative group">
          <div className="relative">
            <img
              src={avatarPreview}
              alt={user.name}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-white dark:ring-gray-700 shadow-xl transition-all duration-300 group-hover:ring-blue-200 dark:group-hover:ring-blue-600 group-hover:shadow-2xl"
            />
            {isUploading && (
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-white border-t-transparent"></div>
              </div>
            )}
          </div>

          {/* Upload overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer"
            onClick={triggerFileInput}
          >
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center transform translate-y-2 group-hover:translate-y-0">
              <Camera className="w-7 h-7 text-white mb-1" />
              <span className="text-sm text-white font-semibold">Change Photo</span>
            </div>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
            <h1 className="text-4xl font-bold text-gradient">{user.name}</h1>
            <div className={`px-5 py-2 rounded-full bg-gradient-to-r ${loyaltyColors[user.loyaltyTier]} text-white text-sm font-bold flex items-center gap-2 shadow-lg`}>
              <Award className="w-5 h-5" />
              {user.loyaltyTier.charAt(0).toUpperCase() + user.loyaltyTier.slice(1)} Member
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">{user.email}</p>

          <div className="flex flex-wrap gap-8 text-sm">
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium">Member for {memberDuration} {memberDuration === 1 ? 'year' : 'years'}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg">
              <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium">{user.loyaltyPoints.toLocaleString()} points</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 px-4 py-2 rounded-lg inline-block">Click on the profile photo to upload a new image</p>
      </div>
    </div>
  );
}
