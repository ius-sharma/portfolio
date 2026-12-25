import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep workspace discovery inside this project when a parent has a lockfile.
  turbopack: {
    root: process.cwd(),
  },
  // Lets a project card grow into its page. Browsers without support just switch pages.
  experimental: { viewTransition: true },
  // Pages of the earlier versions of this site.
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/services/:slug", destination: "/", permanent: false },
      { source: "/projects/ai-resume-analyzer", destination: "/#work", permanent: false },
      { source: "/projects/ai-code-reviewer", destination: "/#work", permanent: false },
    ];
  },
};

export default nextConfig;
