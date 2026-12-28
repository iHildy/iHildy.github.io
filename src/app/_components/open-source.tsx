import Link from "next/link";
import {
  openSourceContributions,
  type GitHubRepoRef,
  type OpenSourceContribution,
} from "@/data/site";
import { GitForkIcon, GitHubIcon, StarIcon } from "./icons";

function formatStars(stars: number): string {
  if (stars >= 1000) {
    return `${(stars / 1000).toFixed(1)}k`;
  }
  return stars.toString();
}

function parseStargazersCount(data: unknown): number | null {
  if (
    typeof data === "object" &&
    data !== null &&
    "stargazers_count" in data &&
    typeof data.stargazers_count === "number"
  ) {
    return data.stargazers_count;
  }
  return null;
}

async function fetchGitHubStars(repo: GitHubRepoRef): Promise<number | null> {
  const { owner, name } = repo;

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "hildy.io",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, {
      headers,
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(`Failed to fetch stars for ${owner}/${name}: ${res.status}`);
      return null;
    }

    const data: unknown = await res.json();
    return parseStargazersCount(data);
  } catch (error) {
    console.error(`Error fetching stars for ${owner}/${name}:`, error);
    return null;
  }
}

async function ContributionCard({
  contribution,
}: {
  contribution: OpenSourceContribution;
}) {
  const stars = await fetchGitHubStars(contribution.repo);

  return (
    <div className="flex flex-col gap-3 group py-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="text-base font-semibold text-black dark:text-white transition-colors leading-tight">
            <Link
              href={contribution.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4 decoration-dashed decoration-2 decoration-gray-700 dark:decoration-gray-400 transition-all ease-in-out transform duration-200"
            >
              {contribution.name}
            </Link>
          </h3>
        </div>
        {stars !== null && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-500 font-medium sm:whitespace-nowrap mt-1 sm:mt-0">
            <StarIcon className="w-4 h-4" />
            <span>{formatStars(stars)} stars</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-500 font-medium mb-1">
            Project
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {contribution.projectDescription}
          </p>
        </div>

        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-500 font-medium mb-1">
            My Contribution
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {contribution.contributionDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href={contribution.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-xs"
        >
          <GitHubIcon className="w-4 h-4" />
          <span>View on GitHub</span>
        </Link>
        {contribution.forkUrl && (
          <Link
            href={contribution.forkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-xs"
          >
            <GitForkIcon className="w-4 h-4 icon icon-tabler icons-tabler-outline icon-tabler-git-fork" />
            <span>My Fork</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function OpenSourceContributions() {
  return (
    <div className="flex flex-col gap-4 w-full border-t border-gray-200 dark:border-gray-700 pt-4">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-black dark:text-white">
          Open Source Contributions
        </h2>
      </div>
      <div className="flex flex-col divide-y divide-gray-300 dark:divide-gray-700 divide-dashed">
        {openSourceContributions.map((contribution) => (
          <ContributionCard key={contribution.id} contribution={contribution} />
        ))}
      </div>
    </div>
  );
}
