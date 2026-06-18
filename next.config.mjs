/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a fully static site in ./out on `next build`, deployable anywhere
  // (Vercel, Netlify, GitHub Pages, any static host). Remove this line if you
  // prefer a Node server via `next start`.
  output: "export",
  images: {
    // next/image optimization is disabled for static export.
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
