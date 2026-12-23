const skills = [
  {
    category: "AI & ML",
    items: "LLMs, RAG Pipelines, SBERT, FAISS, NLP, OCR, PyTorch, TensorFlow",
  },
  {
    category: "Backend & APIs",
    items: "Python, FastAPI, Flask, PostgreSQL, Supabase, Neo4j, ChromaDB",
  },
  {
    category: "Data & DevOps",
    items: "scikit-learn, XGBoost, GitHub Actions CI/CD, Docker, AWS, SQL",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-8 space-y-6">
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-900">About</h2>
        <p className="text-sm leading-relaxed text-neutral-700">
          I&apos;m Siddharth G, an AI &amp; Data Science undergraduate pursuing
          a dual degree at Shiv Nadar University Chennai and IIT Madras. I build
          end-to-end ML systems, LLM-powered backends, and data pipelines that
          solve real-world problems.
        </p>
        <p className="text-sm leading-relaxed text-neutral-700">
          My work spans RAG pipelines, graph-based memory architectures,
          semantic search systems, and scalable API design. I prefer simple,
          practical engineering over unnecessary complexity.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-neutral-900">Skills</h3>
        <dl className="divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="font-medium text-neutral-900">{skill.category}</dt>
              <dd className="text-neutral-600 sm:col-span-2">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
