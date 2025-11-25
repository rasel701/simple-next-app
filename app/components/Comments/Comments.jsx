import React from "react";

const Comments = async ({ commentsPromise }) => {
  const findComment = await commentsPromise;
  return (
    <div>
      <ul className="my-6">
        {findComment.map((comment, index) => (
          <li key={comment.id}>
            {/* <h2>{comment.postId}</h2> */}
            <p>
              {index + 1}. {comment.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Comments;
