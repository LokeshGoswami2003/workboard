import React from "react";

const PostDetails = ({ post, comments, users, onBack }) => {
  //  name by id
  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : "Unknown User";
  };

  // get auther by mail no id
  const getCommentAuthorName = (email) => {
    const user = users.find((u) => u.email === email);
    return user ? user.name : email;
  };

  // if (!post) {
  //   return (
  //     <div style={{ margin: "20px" }}>
  //       <p>Post not found.</p>
  //       <button onClick={onBack}>Back to Posts</button>
  //     </div>
  //   );
  // }

  const postComments = comments.filter((comment) => comment.postId === post.id);

  return (
    <div style={{ margin: "20px" }}>
      <button onClick={onBack} style={{ marginBottom: "20px" }}>
        ← Back to Posts
      </button>
      {/*for the main body*/}
      <div
        style={{
          border: "1px solid #000",
          marginBottom: "20px",
          padding: "10px",
        }}
      >
        <h1>{post.title}</h1>
        <p>By: {getUserName(post.userId)}</p>
        <p>{post.body}</p>
      </div>
      {/*for the comments   body*/}

      <h2>Comments ({postComments.length})</h2>

      {postComments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <div>
          {postComments.map((comment) => (
            <div
              key={comment.id}
              style={{
                border: "1px solid #000",
                marginBottom: "10px",
                padding: "10px",
              }}
            >
              <p>
                <strong>{getCommentAuthorName(comment.email)}</strong>
              </p>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostDetails;
