import { Star, ThumbsUp, ThumbsDown, Flag, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface Review {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: Date;
  helpful: number;
  notHelpful: number;
  verified: boolean;
  images?: string[];
  response?: {
    by: string;
    comment: string;
    date: Date;
  };
}

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'helpful' | 'rating'>('newest');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);

  const filteredReviews = reviews.filter(review => {
    if (filterRating !== 'all' && review.rating !== filterRating) return false;
    if (showVerifiedOnly && !review.verified) return false;
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.date.getTime() - a.date.getTime();
      case 'oldest':
        return a.date.getTime() - b.date.getTime();
      case 'helpful':
        return (b.helpful - b.notHelpful) - (a.helpful - a.notHelpful);
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const voteHelpful = (reviewId: string, isHelpful: boolean) => {
    // This would typically update the review's helpful count
    console.log('Vote:', reviewId, isHelpful);
  };

  const reportReview = (reviewId: string) => {
    // This would typically open a report dialog
    console.log('Report review:', reviewId);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const starSize = size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  const getRatingDistribution = () => {
    const distribution = [0, 0, 0, 0, 0];
    reviews.forEach(review => {
      distribution[review.rating - 1]++;
    });
    return distribution;
  };

  const getAverageRating = () => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const distribution = getRatingDistribution();

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
            <Star className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-1">My Reviews</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Your product reviews and ratings</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{reviews.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Reviews</div>
        </div>
      </div>

      {/* Rating Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Average Rating */}
        <div className="text-center p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-200 dark:border-yellow-700">
          <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {getAverageRating()}
          </div>
          <div className="flex justify-center mb-2">
            {renderStars(parseFloat(getAverageRating()), 'lg')}
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            Based on {reviews.length} reviews
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-12">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{rating}</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(distribution[rating - 1] / reviews.length) * 100}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-300 w-8">
                {distribution[rating - 1]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterRating('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              filterRating === 'all'
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            All Ratings
          </button>
          {[5, 4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => setFilterRating(rating)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                filterRating === rating
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {rating} Star{rating !== 1 ? 's' : ''}
            </button>
          ))}
        </div>

        <div className="flex gap-4 ml-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input-field"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="helpful">Most Helpful</option>
            <option value="rating">Highest Rated</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showVerifiedOnly}
              onChange={(e) => setShowVerifiedOnly(e.target.checked)}
              className="rounded border-gray-300 dark:border-gray-600"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Verified purchases only</span>
          </label>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <div
            key={review.id}
            className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-lg"
          >
            {/* Review Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {review.userAvatar ? (
                    <img src={review.userAvatar} alt={review.userName} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    review.userName.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{review.userName}</h4>
                    {review.verified && (
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full font-medium">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    {renderStars(review.rating)}
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {formatDate(review.date)}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => reportReview(review.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>

            {/* Product Info */}
            <div className="flex items-center gap-4 mb-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <img
                src={review.productImage}
                alt={review.productName}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h5 className="font-semibold text-gray-900 dark:text-white">{review.productName}</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Product reviewed</p>
              </div>
            </div>

            {/* Review Content */}
            <div className="mb-4">
              <h6 className="font-semibold text-gray-900 dark:text-white mb-2">{review.title}</h6>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{review.comment}</p>
            </div>

            {/* Review Images */}
            {review.images && review.images.length > 0 && (
              <div className="flex gap-2 mb-4 overflow-x-auto">
                {review.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Review image ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                ))}
              </div>
            )}

            {/* Response from seller */}
            {review.response && (
              <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="font-semibold text-blue-700 dark:text-blue-300">
                    Response from {review.response.by}
                  </span>
                  <span className="text-sm text-blue-600 dark:text-blue-400">
                    {formatDate(review.response.date)}
                  </span>
                </div>
                <p className="text-blue-700 dark:text-blue-300">{review.response.comment}</p>
              </div>
            )}

            {/* Review Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => voteHelpful(review.id, true)}
                  className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm">{review.helpful}</span>
                </button>
                <button
                  onClick={() => voteHelpful(review.id, false)}
                  className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <ThumbsDown className="w-4 h-4" />
                  <span className="text-sm">{review.notHelpful}</span>
                </button>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {review.helpful + review.notHelpful} people found this helpful
              </span>
            </div>
          </div>
        ))}
      </div>

      {sortedReviews.length === 0 && (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            No reviews found
          </h3>
          <p className="text-gray-500 dark:text-gray-500">
            Try adjusting your filters to see more reviews
          </p>
        </div>
      )}

      {/* Review Stats */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {reviews.filter(r => r.verified).length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Verified Reviews</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {reviews.filter(r => r.images && r.images.length > 0).length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">With Photos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {reviews.filter(r => r.response).length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Seller Responses</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round(reviews.reduce((sum, r) => sum + r.helpful, 0) / reviews.length)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Avg Helpful Votes</div>
          </div>
        </div>
      </div>
    </div>
  );
}