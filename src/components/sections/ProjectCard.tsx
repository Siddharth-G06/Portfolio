interface ProjectCardProps {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  html_url: string;
  homepage?: string | null;
}

export function ProjectCard({
  name,
  description,
  language,
  stars,
  forks,
  topics,
  html_url,
  homepage,
}: ProjectCardProps) {
  const tags = [language, ...(topics || [])].filter(Boolean).slice(0, 4);

  return (
    <article className="flex flex-col justify-between gap-4 rounded-md border border-neutral-200 p-4">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-neutral-900">
          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {name}
          </a>
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">
          {description || "No description provided."}
        </p>
        {tags.length > 0 && (
          <p className="font-mono text-xs text-neutral-500">
            {tags.join(" · ")}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2 text-xs text-neutral-500">
        <span>
          ★ {stars}
          {forks > 0 ? ` · Forks ${forks}` : ""}
        </span>
        <div className="flex gap-3">
          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Code
          </a>
          {homepage && (
            <a
              href={homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
            >
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
