export default async function fetchAllPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: {
      revalidate: 10,
    },
  });
  if (!res.ok) {
    throw new Error("There was an error fetching posts");
  }
  return res.json();
}
