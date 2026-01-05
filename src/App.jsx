import React, { useState, useEffect } from "react";
import Home from "./components/Home";
import PostDetails from "./components/PostDetails";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // getting all data in parallel
        const [postsRes, commentsRes, usersRes] = await Promise.all([
          fetch("https://jsonplaceholder.typicode.com/posts"),
          fetch("https://jsonplaceholder.typicode.com/comments"),
          fetch("https://jsonplaceholder.typicode.com/users"),
        ]);

        if (!postsRes.ok || !commentsRes.ok || !usersRes.ok) {
          throw new Error("error ");
        }

        const postsData = await postsRes.json();
        const commentsData = await commentsRes.json();
        const usersData = await usersRes.json();

        setPosts(postsData);
        setComments(commentsData);
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handlePostClick = (postId) => {
    setSelectedPostId(postId);
  };

  const handleBack = () => {
    setSelectedPostId(null);
  };

  const selectedPost = posts.find((p) => p.id === selectedPostId);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-200 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg border-2 border-gray-400 shadow-lg">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-900 text-lg font-bold">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-white p-8 rounded-lg border-2 border-red-500 shadow-lg">
          <div className="text-red-600 text-5xl mb-4 font-bold">⚠️</div>
          <p className="text-gray-900 text-xl font-bold mb-2">Error</p>
          <p className="text-gray-800 mb-6 font-semibold">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold shadow-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {selectedPostId ? (
        <PostDetails
          post={selectedPost}
          comments={comments}
          users={users}
          onBack={handleBack}
        />
      ) : (
        <Home
          posts={posts}
          users={users}
          onPostClick={handlePostClick}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      )}
    </div>
  );
};

export default App;
