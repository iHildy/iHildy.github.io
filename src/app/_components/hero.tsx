import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";

export default function Hero() {
  return (
<div className="flex flex-col gap-4">

        <Image src="/pfp.webp" alt="Ian Hildebrand" width={100} height={100} className="rounded-lg" priority />
        <h1 className="text-3xl font-bold font-celine text-black dark:text-white">Ian Hildebrand</h1>

        <p className="text-base text-gray-900 dark:text-gray-100">
          Welcome to my corner of the internet. I&apos;m a software engineer and
          entrepreneur based in San Francisco. I&apos;m a perfectionist turned interface and tool developer who loves to make pixel-perfect UIs and automations to make lives easier.
        </p>
        <div className="flex flex-row gap-3">
          <Link className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white" href="mailto:hello@hildy.io" aria-label="Email Ian">
            <FaEnvelope className="w-6 h-6" aria-hidden="true" />
          </Link>
          <Link className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white" target="_blank" href="https://github.com/ihildy" aria-label="GitHub">
            <FaGithub className="w-6 h-6" aria-hidden="true" />
          </Link>
          <Link className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white" target="_blank" href="https://www.linkedin.com/in/ian-hildebrand/" aria-label="LinkedIn">
            <FaLinkedin className="w-6 h-6" aria-hidden="true" />
          </Link>
          <Link className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 p-1 rounded-lg text-black dark:text-white" target="_blank" href="https://x.com/ihildy" aria-label="X">
            <FaXTwitter className="w-6 h-6" aria-hidden="true" />
          </Link>
          <Link
            href="/resume.pdf"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-2 py-1 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
          >
            <span>View CV</span>
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
    </div>
  );
}
