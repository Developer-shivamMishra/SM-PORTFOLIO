import Link from "next/link";
import ProjectSketch from "@/components/work/ProjectSketch";
import { projects, profile, type Project } from "@/data/data";
import { cn } from "@/lib/utils";

const mono = "font-[family-name:var(--font-jetbrains-mono)]";

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={`${project.name} home page`}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return project.sketch ? <ProjectSketch sketch={project.sketch} /> : null;
}

function ProjectCard({
  project,
  featured,
}: {
  project: Project;
  featured?: boolean;
}) {
  const previewClass = cn(
    "block aspect-[5/3] overflow-hidden border-b border-border bg-zinc-50 dark:bg-zinc-900/60",
    featured && "md:aspect-auto md:border-b-0 md:border-r",
  );

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card/50 shadow-sm dark:bg-zinc-900/40",
        featured && "sm:col-span-2 md:grid md:grid-cols-[1.45fr_1fr]",
      )}
    >
      {project.liveLink ? (
        <Link
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name}`}
          className={previewClass}
        >
          <ProjectPreview project={project} />
        </Link>
      ) : (
        <div className={previewClass}>
          <ProjectPreview project={project} />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            {project.name}
          </h2>
          <p
            className={`mt-1.5 text-[11px] font-medium uppercase tracking-wide text-sky-700 dark:text-sky-400 ${mono}`}
          >
            {project.tech}
          </p>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.desc}
        </p>

        <div className={`flex flex-wrap gap-x-4 gap-y-1 text-sm ${mono}`}>
          {project.status === "in-progress" ? (
            <span className="text-amber-700 dark:text-amber-400">
              * in progress
            </span>
          ) : null}
          {project.liveLink ? (
            <Link
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 transition-colors hover:text-sky-700 dark:hover:text-sky-400"
            >
              → live
            </Link>
          ) : null}
          {project.sourceLink ? (
            <Link
              href={project.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 transition-colors hover:text-sky-700 dark:hover:text-sky-400"
            >
              → source
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <div className="animate-blur-in space-y-8">
      <header
        className={`flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground ${mono}`}
      >
        <span className="text-foreground/90">~/projects</span>
        <span>things i&apos;m building</span>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            featured={index === 0}
          />
        ))}
      </div>

      <footer className={`border-t border-border pt-6 text-sm ${mono}`}>
        <Link
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-sky-700 dark:hover:text-sky-400"
        >
          → more on github
        </Link>
      </footer>
    </div>
  );
}
