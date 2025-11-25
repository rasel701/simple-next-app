import Comments from "@/app/components/Comments/Comments";
import fetchAllPosts from "@/lib/getAllPost";
import singlePost from "@/lib/getPost";
import fetchSingleComment from "@/lib/getPostComment";
import React, { Suspense } from "react";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const findPost = await singlePost(id);
  return {
    title: findPost.title,
    description: findPost.body,
  };
}

const Post = async ({ params }) => {
  const { id } = await params;

  const postPromise = singlePost(id);
  const commentsPromise = fetchSingleComment(id);

  //   const [findPost, findComment] = await Promise.all([
  //     postPromise,
  //     commentsPromise,
  //   ]);

  const findPost = await postPromise;

  return (
    <div>
      <div className="bg-cyan-300 p-6 rounded-lg">
        <h2 className="text-3xl text-center mb-2 text-amber-300 ">
          Post No - {findPost.id}
        </h2>
        <h2 className="text-center text-2xl font-bold">{findPost.title}</h2>
        <p className="my-3 text-black">{findPost.body}</p>
      </div>
      <Suspense
        fallback={
          <div className="text-2xl text-shadow-violet-600">
            Comment is loding new ....
          </div>
        }
      >
        <Comments commentsPromise={commentsPromise} />
      </Suspense>
    </div>
  );
};

export default Post;

export async function generateStaticParams() {
  const res = await fetchAllPosts();

  return res.map((post) => ({ id: post.id.toString() }));
}
