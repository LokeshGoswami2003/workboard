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
      <div style={{ margin: "20px" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ margin: "20px" }}>
        <p>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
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
