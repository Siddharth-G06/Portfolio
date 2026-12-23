import { GitHubRepo } from "@/lib/github";
import { ProjectCard } from "@/components/sections/ProjectCard";

interface ProjectsProps {
  repos: GitHubRepo[];
  username: string;
}

export function Projects({ repos, username }: ProjectsProps) {
  const hasRepos = repos && repos.length > 0;

  return (
    <section id="work" className="scroll-mt-8 space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold text-neutral-900">Projects</h2>
        <a
          href={`https://github.com/${username}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
        >
          All repos on GitHub
        </a>
      </div>

      {hasRepos ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {repos.map((repo) => (
            <ProjectCard
              key={repo.id}
              name={repo.name}
              description={repo.description}
              language={repo.language}
              stars={repo.stargazers_count}
              forks={repo.forks_count}
              topics={repo.topics}
              html_url={repo.html_url}
              homepage={repo.homepage}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-md border border-neutral-200 p-4 text-sm text-neutral-600">
          Could not load GitHub repositories right now. You can browse them
          directly on{" "}
          <a
            href={`https://github.com/${username}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-4"
          >
            GitHub
          </a>
          .
        </p>
      )}
    </section>
  );
}
