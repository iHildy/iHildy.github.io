import Link from "next/link";
import { sideProjects } from "@/data/site";
import { ExternalLinkIcon, GitHubIcon, LockIcon } from "./icons";

export default function Projects() {
  return (
    <div className="flex flex-col gap-4 w-full border-t border-gray-200 dark:border-gray-700 pt-4">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-black dark:text-white">
          Side Projects
        </h2>
      </div>
      <div className="flex flex-col divide-y divide-gray-300 dark:divide-gray-700 divide-dashed">
        {sideProjects.map((project) => (
          <div key={project.id} className="flex flex-col gap-3 group py-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="text-base font-semibold text-black dark:text-white transition-colors leading-tight">
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 decoration-dashed decoration-2 decoration-gray-700 dark:decoration-gray-400 transition-all ease-in-out transform duration-200"
                    >
                      {project.name}
                    </Link>
                  ) : (
                    project.name
                  )}
                </h3>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500 font-medium sm:whitespace-nowrap mt-1 sm:mt-0">
                {project.period}
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {project.description}
            </p>

            <div className="flex items-center gap-4">
              {!project.isPrivate && project.githubUrl && (
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-xs"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>View Code</span>
                </Link>
              )}
              {project.isPrivate && !project.liveUrl && (
                <div className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 text-xs">
                  <LockIcon className="w-4 h-4" />
                  <span>Private</span>
                </div>
              )}
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-xs"
                >
                  <ExternalLinkIcon className="w-4 h-4" />
                  <span>Live Demo</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
