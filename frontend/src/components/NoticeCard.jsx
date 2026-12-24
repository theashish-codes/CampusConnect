import { useState } from 'react';

const NoticeCard = ({ notice, onView }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Priority badge colors
  const priorityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  };

  // Category badge colors
  const categoryColors = {
    general: 'bg-gray-100 text-gray-800',
    urgent: 'bg-red-100 text-red-800',
    exam: 'bg-purple-100 text-purple-800',
    event: 'bg-green-100 text-green-800',
    holiday: 'bg-blue-100 text-blue-800',
    academic: 'bg-indigo-100 text-indigo-800'
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border-l-4 ${
        notice.isPinned 
          ? 'border-yellow-500 bg-yellow-50/30' 
          : 'border-blue-500'
      }`}
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {notice.isPinned && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  📌 Pinned
                </span>
              )}
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${categoryColors[notice.category]}`}>
                {notice.category.toUpperCase()}
              </span>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityColors[notice.priority]}`}>
                {notice.priority.toUpperCase()}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {notice.title}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="text-gray-700 mb-3">
          <p className={`${!isExpanded && 'line-clamp-3'}`}>
            {notice.content}
          </p>
          {notice.content.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-1"
            >
              {isExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
              </svg>
              {notice.postedBy?.name || 'Admin'}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
              </svg>
              {formatDate(notice.createdAt)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
            </svg>
            {notice.views || 0}
          </div>
        </div>

        {/* Department tag if specific */}
        {notice.department && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
              🏛️ {notice.department}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticeCard;