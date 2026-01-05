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

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-lg border-2 border-gray-400 shadow-lg">
          <p className="text-gray-900 font-bold text-lg mb-4">
            Post not found.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold shadow-md"
          >
            Back to Posts
          </button>
        </div>
      </div>
    );
  }

  const postComments = comments.filter((comment) => comment.postId === post.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-300 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* nav for backing*/}
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-gray-900 hover:text-gray-900 font-bold transition-colors group bg-white px-4 py-2 rounded-lg border-2 border-gray-400 shadow-md hover:border-blue-600"
        >
          <span className="mr-2 group-hover:-translate-x-1 transition-transform font-bold">
            ←
          </span>
          Back to Posts
        </button>

        {/* post body */}
        <article className="bg-white rounded-lg p-8 shadow-lg border-2 border-gray-400 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>
          <div className="flex items-center mb-6 pb-6 border-b-2 border-gray-400">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3 border-2 border-blue-700">
              <span className="text-white font-bold text-sm">
                {getUserName(post.userId).charAt(0).toUpperCase()}
              </span>
            </div>
            <p className="text-gray-800 font-semibold">
              By{" "}
              <span className="font-bold text-gray-900">
                {getUserName(post.userId)}
              </span>
            </p>
          </div>
          <p className="text-gray-900 leading-relaxed whitespace-pre-wrap font-medium">
            {post.body}
          </p>
        </article>

        {/* comments list  */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Comments</h2>
          <p className="text-gray-800 font-semibold text-sm">
            {postComments.length}{" "}
            {postComments.length === 1 ? "comment" : "comments"}
          </p>
        </div>

        {postComments.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center border-2 border-gray-400 shadow-md">
            <p className="text-gray-800 font-semibold">No comments yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {postComments.map((comment) => (
              <div
                key={comment.id}
                className="bg-white rounded-lg p-6 shadow-md border-2 border-gray-400 hover:shadow-lg hover:border-blue-600 transition-all"
              >
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mr-3 border-2 border-gray-700">
                    <span className="text-white font-bold text-xs">
                      {getCommentAuthorName(comment.email)
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  </div>
                  <p className="font-bold text-gray-900">
                    {getCommentAuthorName(comment.email)}
                  </p>
                </div>
                <p className="text-gray-900 leading-relaxed whitespace-pre-wrap ml-11 font-medium">
                  {comment.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostDetails;
