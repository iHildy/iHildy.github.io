/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/dorm",
        destination:
          "https://ihildy.notion.site/Dorm-Packing-List-7c373e28e3b14bef98ba3d4a144078ed",
        permanent: true,
      },
      {
        source: "/classes",
        destination:
          "https://ihildy.notion.site/Degree-Plan-6434d14cd4464e6e8f95edd7de4318e9?pvs=4",
        permanent: true,
      },
      {
        source: "/productivity",
        destination: "https://youtu.be/T6hmdrsLQj8",
        permanent: true,
      },
      {
        source: "/tips",
        destination: "https://tips.hildy.dev/",
        permanent: true,
      },
      {
        source: "/tip",
        destination: "https://tips.hildy.dev/",
        permanent: true,
      },
      {
        source: "/cartshare",
        destination:
          "https://docs.google.com/presentation/d/1EvO22ty_rolJJXQ3be7ZEVKRZngqT_qsnp7WMt7Sdio/edit?usp=sharing",
        permanent: true,
      },
      {
        source: "/resume",
        destination: "/resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default config;
