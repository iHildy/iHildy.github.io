import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site, siteBio, siteUrls } from "@/data/site";
import { ExternalLinkIcon } from "./icons";

export default function Hero() {
  return (
    <div className="flex flex-col gap-4">
      <Image
        src={site.avatar.path}
        alt={site.name}
        width={100}
        height={100}
        className="rounded-lg"
        priority
      />
      <h1 className="text-3xl font-bold font-celine text-black dark:text-white">
        {site.name}
      </h1>

      <p className="text-base text-gray-900 dark:text-gray-100">
        {siteBio.hero}
      </p>
      <div className="flex flex-row gap-3">
        <Link
          className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white"
          href={siteUrls.mailto}
          aria-label={`Email ${site.firstName}`}
        >
          <FaEnvelope className="w-6 h-6" aria-hidden="true" />
        </Link>
        <Link
          className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white"
          target="_blank"
          rel="noopener noreferrer"
          href={siteUrls.github}
          aria-label="GitHub"
        >
          <FaGithub className="w-6 h-6" aria-hidden="true" />
        </Link>
        <Link
          className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white"
          target="_blank"
          rel="noopener noreferrer"
          href={siteUrls.linkedin}
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-6 h-6" aria-hidden="true" />
        </Link>
        <Link
          className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white"
          target="_blank"
          rel="noopener noreferrer"
          href={siteUrls.x}
          aria-label="X"
        >
          <FaXTwitter className="w-6 h-6" aria-hidden="true" />
        </Link>
        <Link
          href={site.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2 py-1 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
        >
          <span>View CV</span>
          <ExternalLinkIcon className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
