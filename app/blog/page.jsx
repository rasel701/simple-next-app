import Link from "next/link";
import React from "react";

const Blog = () => {
  const blogs = [
    {
      id: 1,
      title: "Understanding JavaScript Closures",
      description:
        "Learn how closures work in JavaScript and how they help you write cleaner and more powerful functions.",
    },
    {
      id: 2,
      title: "What is React useEffect?",
      description:
        "A beginner-friendly explanation of the useEffect hook, with examples for different use cases.",
    },
    {
      id: 3,
      title: "Next.js Routing Explained",
      description:
        "Understand how Next.js file-based routing works and how to build pages and nested routes effectively.",
    },
    {
      id: 4,
      title: "How to Connect MongoDB with Node.js",
      description:
        "Step-by-step guide on setting up MongoDB, writing queries, and connecting with a Node.js backend.",
    },
    {
      id: 5,
      title: "CSS Flexbox Made Easy",
      description:
        "A simple explanation of CSS Flexbox with examples so you can build responsive layouts quickly.",
    },
  ];

  return (
    <div>
      <h2>Thsi is a blog page</h2>
      <div className="flex flex-wrap gap-6 my-7">
        {blogs.map((item) => (
          <Link
            href={`/blog/${item.id}`}
            className="bg-amber-100 text-black p-4 rounded-lg cursor-pointer"
            key={item.id}
          >
            <h2 className="text-center text-2xl">{item.id}</h2>
            <h2>{item.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;
