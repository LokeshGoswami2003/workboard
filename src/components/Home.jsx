import React from "react";

const Home = ({ posts, users, onPostClick, searchTerm, onSearchChange }) => {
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

  return (
    <div style={{ margin: "20px" }}>
      <h1>Social Media Posts</h1>

      {/* search bar func */}
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ marginBottom: "20px", padding: "5px" }}
      />

      {filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div>
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onPostClick(post.id)}
              style={{
                border: "1px solid #000",
                marginBottom: "10px",
                padding: "10px",
              }}
            >
              <h3>{post.title}</h3>
              <p>By: {getUserName(post.userId)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
