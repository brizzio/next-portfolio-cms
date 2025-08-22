next-portfolio-cms/
├─ app/
│  ├─ layout.jsx
│  ├─ components/
│  │  ├─ Header.jsx
│  │  └─ Footer.jsx
│  ├─ blog/
│  │  ├─ page.jsx
│  │  └─ [slug]/page.jsx
│  ├─ projects/
│  │  └─ page.jsx
│  └─ cv/
│     └─ page.jsx
├─ content/
│  ├─ posts/
│  │  └─ example-post.md
│  ├─ projects.yaml
│  └─ cv.yaml
├─ package.json
└─ next.config.js


1. Folder structure
next-portfolio-cms/
├─ app/
│  ├─ layout.jsx
│  ├─ components/
│  │  ├─ Header.jsx
│  │  └─ Footer.jsx
│  ├─ blog/
│  │  ├─ page.jsx
│  │  └─ [slug]/page.jsx
│  ├─ projects/
│  │  └─ page.jsx
│  └─ cv/
│     └─ page.jsx
├─ content/
│  ├─ posts/
│  │  └─ example-post.md
│  ├─ projects.yaml
│  └─ cv.yaml
├─ package.json
└─ next.config.js

2. app/layout.jsx
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: {
    template: "%s | Portfolio",
    default: "Portfolio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className="antialiased text-white bg-blue-900">
        <div className="flex flex-col min-h-screen px-6 bg-noise sm:px-12">
          <div className="flex flex-col w-full max-w-5xl mx-auto grow">
            <Header />
            <main className="grow">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}

3. app/components/Header.jsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">My Portfolio</h1>
      <nav className="flex gap-4">
        <Link href="/blog" className="hover:underline">Blog</Link>
        <Link href="/projects" className="hover:underline">Projects</Link>
        <Link href="/cv" className="hover:underline">CV</Link>
      </nav>
    </header>
  );
}

4. app/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="py-4 mt-12 text-center text-gray-300 text-sm">
      &copy; {new Date().getFullYear()} Fabrizio Salvade. All rights reserved.
    </footer>
  );
}

5. app/blog/page.jsx — blog list
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

export default function BlogPage() {
  const postsDir = path.join(process.cwd(), "content/posts");
  const files = fs.existsSync(postsDir) ? fs.readdirSync(postsDir) : [];

  const posts = files.map((filename) => {
    const filePath = path.join(postsDir, filename);
    const fileContents = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContents);

    return {
      slug: filename.replace(/\.md$/, ""),
      ...data,
      content,
    };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="block p-4 bg-white text-black rounded hover:bg-gray-100"
        >
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p className="text-sm text-gray-600">{post.date}</p>
          <p className="mt-2">{post.content.slice(0, 150)}...</p>
        </Link>
      ))}
    </div>
  );
}

6. app/blog/[slug]/page.jsx — dynamic blog post
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export default function PostPage({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), "content/posts", `${slug}.md`);

  if (!fs.existsSync(filePath)) return <p className="text-red-500">Post not found</p>;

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

export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "content/posts");
  const files = fs.existsSync(postsDir) ? fs.readdirSync(postsDir) : [];

  return files.map((filename) => ({
    slug: filename.replace(/\.md$/, ""),
  }));
}

7. app/projects/page.jsx
import fs from "fs";
import path from "path";
import yaml from "yaml";

export default function ProjectsPage() {
  const projectsPath = path.join(process.cwd(), "content/projects.yaml");

  if (!fs.existsSync(projectsPath)) return <p className="text-red-500">projects.yaml not found</p>;

  const file = fs.readFileSync(projectsPath, "utf-8");
  const projects = yaml.parse(file);

  if (!Array.isArray(projects)) return <p className="text-red-500">projects.yaml must be an array</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Projects</h1>
      {projects.map((p, i) => (
        <div key={i} className="p-4 bg-white text-black rounded">
          <h2 className="text-xl font-semibold">{p.name}</h2>
          <p className="text-gray-700">{p.description}</p>
          {p.url && (
            <a href={p.url} className="text-blue-600 underline" target="_blank">
              Visit project →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

8. app/cv/page.jsx
import fs from "fs";
import path from "path";
import yaml from "yaml";

export default function CVPage() {
  const cvPath = path.join(process.cwd(), "content/cv.yaml");

  if (!fs.existsSync(cvPath)) return <p className="text-red-500">cv.yaml not found</p>;

  const file = fs.readFileSync(cvPath, "utf-8");
  const cv = yaml.parse(file);

  if (!cv) return <p className="text-red-500">cv.yaml is empty or invalid</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{cv.name}</h1>
      <h2 className="text-xl text-gray-300">{cv.title}</h2>

      {Array.isArray(cv.experience) && cv.experience.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold mt-4">Experience</h3>
          <ul className="list-disc list-inside space-y-2">
            {cv.experience.map((exp, i) => (
              <li key={i}>
                <span className="font-semibold">{exp.company}</span> – {exp.role}{" "}
                <span className="text-sm text-gray-400">({exp.period})</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

9. Example content
content/posts/example-post.md
---
title: My First Post
date: 2025-08-22
---

This is the **content** of my first post.

content/projects.yaml
- name: Portfolio Website
  description: Personal portfolio built with Next.js
  url: https://example.com
- name: Blog Starter
  description: Markdown-based blog platform
  url: https://example-blog.com

content/cv.yaml
name: Fabrizio Salvade
title: Full Stack Developer
experience:
  - company: ACME Corp
    role: Frontend Developer
    period: 2019-2021
  - company: Netlify
    role: Developer Advocate
    period: 2021-2023




# Next.js on Netlify Platform Starter

[Live Demo](https://nextjs-platform-starter.netlify.app/)

A modern starter based on Next.js 14 (App Router), Tailwind, and [Netlify Core Primitives](https://docs.netlify.com/core/overview/#develop) (Edge Functions, Image CDN, Blob Store).

In this site, Netlify Core Primitives are used both implictly for running Next.js features (e.g. Route Handlers, image optimization via `next/image`, and more) and also explicitly by the user code.

Implicit usage means you're using any Next.js functionality and everything "just works" when deployed - all the plumbing is done for you. Explicit usage is framework-agnostic and typically provides more features than what Next.js exposes.

## Deploying to Netlify

This site requires [Netlify Next Runtime v5](https://docs.netlify.com/frameworks/next-js/overview/) for full functionality. That version is now being gradually rolled out to all Netlify accounts.

After deploying via the button below, please visit the **Site Overview** page for your new site to check whether it is already using the v5 runtime. If not, you'll be prompted to opt-in to to v5.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/netlify-templates/next-platform-starter)

## Developing Locally

1. Clone this repository, then run `npm install` in its root directory.

2. For the starter to have full functionality locally (e.g. edge functions, blob store), please ensure you have an up-to-date version of Netlify CLI. Run:

```
npm install netlify-cli@latest -g
```

3. Link your local repository to the deployed Netlify site. This will ensure you're using the same runtime version for both local development and your deployed site.

```
netlify link
```

4. Then, run the Next.js development server via Netlify CLI:

```
netlify dev
```

If your browser doesn't navigate to the site automatically, visit [localhost:8888](http://localhost:8888).
