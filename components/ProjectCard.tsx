import { ArrowUpRight, Code2 } from "lucide-react";
import type { ProjectItem } from "@/content/data";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function isValidExternalUrl(url: string): boolean {
  return url.trim().startsWith("http://") || url.trim().startsWith("https://");
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLive = isValidExternalUrl(project.liveUrl);
  const hasGithub = isValidExternalUrl(project.githubUrl);
  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col justify-between rounded-lg border border-neutral-800 bg-[#141414] p-6 transition-colors duration-200 hover:border-[#E10600]/80">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#FF524C]">
            BUILD {cardNumber}
          </span>
          {project.status === "in-progress" ? (
            <span className="rounded border border-[#E10600]/60 bg-[#E10600]/15 px-2.5 py-0.5 text-xs font-medium text-white">
              In progress
            </span>
          ) : (
            <span className="rounded border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-xs font-medium text-neutral-300">
              Project
            </span>
          )}
        </div>

        <h3 className="font-display text-3xl leading-none tracking-wide text-white transition-colors duration-200 group-hover:text-white">
          {project.title}
        </h3>

        <dl className="mt-5 space-y-4 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Problem
            </dt>
            <dd className="mt-1 text-neutral-200">{project.problem}</dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              What I built
            </dt>
            <dd className="mt-1 text-neutral-200">{project.whatIBuilt}</dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Result
            </dt>
            <dd className="mt-1 border-l-2 border-[#E10600] pl-3 text-white">
              {project.result}
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Tech stack
          </p>
          <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-neutral-800 bg-[#0D0D0D] px-2.5 py-1 text-xs font-medium text-neutral-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-800 pt-4">
        {hasLive ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-[#E10600] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B80500]"
            aria-label={`Open live site for ${project.title}`}
          >
            <span>Live</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded border border-neutral-800 bg-[#0D0D0D] px-3 py-1.5 text-xs font-medium text-neutral-400">
            Live: [TODO]
          </span>
        )}

        {hasGithub ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-neutral-700 bg-[#1A1A1A] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white"
            aria-label={`View GitHub repository for ${project.title}`}
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded border border-neutral-800 bg-[#0D0D0D] px-3 py-1.5 text-xs font-medium text-neutral-400">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub: [TODO]</span>
          </span>
        )}
      </div>
    </article>
  );
}
