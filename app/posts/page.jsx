import fetchAllPosts from "@/lib/getAllPost";
import Link from "next/link";
import React from "react";

const Posts = async () => {
  const result = await fetchAllPosts();

  return (
    <div>
      <h2>All Posts</h2>
      <div className="my-7 grid grid-cols-4 gap-4 text-center ">
        {result.map((post) => (
          <Link
            href={`/posts/${post.id}`}
            className="bg-yellow-100 text-black p-2 rounded-lg"
            key={post.id}
          >
            <h2>{post.id}</h2>
            <p>{post.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Posts;
