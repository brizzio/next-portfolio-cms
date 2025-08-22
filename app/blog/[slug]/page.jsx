import fs from "fs";
import path from "path";
import matter from "gray-matter";

export default function PostPage({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), "content/posts", `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return <p className="text-red-500">Post not found</p>;
  }

  const fileContents = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContents);

  return (
    <article className="p-6 bg-white text-black rounded space-y-4">
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <p className="text-gray-600">{data.date}</p>
      <div>{content}</div>
    </article>
  );
}

// Generate static params for all posts
export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "content/posts");
  const files = fs.readdirSync(postsDir);

  return files.map((filename) => ({
    slug: filename.replace(/\.md$/, ""),
  }));
}
