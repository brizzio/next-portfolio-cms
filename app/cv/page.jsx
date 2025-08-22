import fs from "fs";
import path from "path";
import yaml from "yaml";

export default function CVPage() {
  const cvPath = path.join(process.cwd(), "content/cv.yaml");

  if (!fs.existsSync(cvPath)) {
    return <p className="text-red-500">cv.yaml not found</p>;
  }

  const file = fs.readFileSync(cvPath, "utf-8");
  const cv = yaml.parse(file);

  if (!cv) {
    return <p className="text-red-500">cv.yaml is empty or invalid</p>;
  }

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
