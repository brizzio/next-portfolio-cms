import fs from "fs";
import path from "path";
import yaml from "yaml";

export default function ProjectsPage() {
  // Make sure the file exists
  const projectsPath = path.join(process.cwd(), "content/projects.yaml");

  if (!fs.existsSync(projectsPath)) {
    return <p className="text-red-500">projects.yaml not found</p>;
  }

  // Read and parse YAML
  const file = fs.readFileSync(projectsPath, "utf-8");
  const projects = yaml.parse(file);

  // Check if projects is an array
  if (!Array.isArray(projects)) {
    return <p className="text-red-500">projects.yaml must contain an array of projects</p>;
  }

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
