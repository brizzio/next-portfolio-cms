import { defineStackbitConfig } from "@stackbit/types";
import { GitContentSource } from "@stackbit/cms-git";

export default defineStackbitConfig({
  stackbitVersion: "~0.6.0",
  contentSources: [
    new GitContentSource({
      rootPath: __dirname,
      contentDirs: ["content/posts", "content"],
      models: [
        // Blog posts
        {
          name: "Post",
          type: "markdown",
          urlPath: "/blog/{slug}",
          folder: "content/posts",
          fields: [
            { name: "title", type: "string", required: true },
            { name: "date", type: "string", required: true },
            { name: "content", type: "markdown", required: true }
          ]
        },

        // Projects
        {
          name: "Projects",
          type: "yaml",
          filePath: "content/projects.yaml",
          urlPath: "/projects",
          fields: [
            {
              name: "projects",
              type: "list",
              fields: [
                { name: "name", type: "string", required: true },
                { name: "description", type: "string" },
                { name: "url", type: "string" }
              ]
            }
          ]
        },

        // CV
        {
          name: "CV",
          type: "yaml",
          filePath: "content/cv.yaml",
          urlPath: "/cv",
          fields: [
            { name: "name", type: "string", required: true },
            { name: "title", type: "string" },
            {
              name: "experience",
              type: "list",
              fields: [
                { name: "company", type: "string", required: true },
                { name: "role", type: "string", required: true },
                { name: "period", type: "string" }
              ]
            }
          ]
        }
      ],

      assetsConfig: {
        referenceType: "static",
        staticDir: "public",
        uploadDir: "images",
        publicPath: "/"
      }
    })
  ]
});
