const entries = [
  {
    year: "Aug 2024 – Present",
    role: "B.Tech — Artificial Intelligence & Data Science",
    organization: "Shiv Nadar University Chennai",
    description:
      "CGPA: 9.00/10. Coursework covers machine learning, deep learning, data structures & algorithms, probability & statistics, and system design.",
  },
  {
    year: "Sep 2024 – Present",
    role: "B.Sc — Electronic Systems",
    organization: "Indian Institute of Technology Madras",
    description:
      "Online degree programme (CGPA: 8.18/10), building foundations in linear algebra, probability, and core engineering principles.",
  },
  {
    year: "2025",
    role: "Shell.ai Hackathon — Fuel Blend Prediction",
    organization: "Global Competition · Rank 53rd",
    description:
      "Built ensemble regression models (XGBoost, LightGBM, CatBoost) with feature engineering to predict fuel blend properties. Achieved 90.8% accuracy and ranked 53rd globally.",
  },
  {
    year: "2025",
    role: "Smart India Hackathon (SIH) — Participant",
    organization: "National Hackathon",
    description:
      "Built ML solutions for government problem statements combining structured tabular data with OCR and NLP text pipelines.",
  },
];

export function Timeline() {
  return (
    <section id="journey" className="scroll-mt-8 space-y-5">
      <h2 className="text-lg font-semibold text-neutral-900">
        Education &amp; Hackathons
      </h2>

      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {entries.map((entry) => (
          <div key={entry.role} className="space-y-1.5 py-4">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-sm font-semibold text-neutral-900">
                {entry.role}
              </h3>
              <span className="shrink-0 text-xs text-neutral-500">
                {entry.year}
              </span>
            </div>
            <p className="text-xs font-medium text-neutral-600">
              {entry.organization}
            </p>
            <p className="text-sm leading-relaxed text-neutral-700">
              {entry.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
