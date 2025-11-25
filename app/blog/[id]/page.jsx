import { notFound } from "next/navigation";
import React from "react";

const SingleBlog = async ({ params }) => {
  const { id } = await params;
  console.log(id);

  if (id === "6") {
    return notFound();
  }

  return (
    <div>
      <h2>Single bolg-{id}</h2>
    </div>
  );
};

export default SingleBlog;
