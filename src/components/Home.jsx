import React, { useEffect } from "react";

const Home = ({
  posts,
  users,
  onPostClick,
  searchTerm,
  onSearchChange,
  currentPage,
  onPageChange,
}) => {
  const postsPerPage = 10;

  //  name by id
  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : "Unknown User";
  };

  // filter posts based on text
  const filteredPosts = posts.filter((post) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    const titleMatch = post.title.toLowerCase().includes(searchLower);
    const authorMatch = getUserName(post.userId)
      .toLowerCase()
      .includes(searchLower);
    return titleMatch || authorMatch;
  });

  // Reset ----------page 1 if search
  useEffect(() => {
    onPageChange(1);
  }, [searchTerm, onPageChange]);

  // pages no.
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-300 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* TOP*/}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Social Media Posts
          </h1>
          <p className="text-gray-800 font-medium">
            Discover and explore posts from our community
          </p>
        </div>

        {/* search*/}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-400 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all shadow-md hover:shadow-lg font-medium"
          />
        </div>

        {/* posts  */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border-2 border-gray-400">
            <p className="text-gray-800 text-lg font-semibold">
              No posts found.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {paginatedPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => onPostClick(post.id)}
                  className="bg-white rounded-lg p-6 shadow-lg border-2 border-gray-400 cursor-pointer transition-all hover:shadow-xl hover:border-blue-600 hover:-translate-y-1"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-700 font-medium">
                    By{" "}
                    <span className="font-bold text-gray-900">
                      {getUserName(post.userId)}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* page nav*/}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border-2 border-gray-400 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-600 transition-colors"
                >
                  Previous
                </button>
                <span className="text-gray-900 font-bold">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border-2 border-gray-400 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-600 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
