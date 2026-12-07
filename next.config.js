/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_BASE_PATH || ''

const nextConfig = {
  reactStrictMode: true,
  // static export: the site is plain HTML/CSS/JS, deployable to GitHub Pages,
  // surge, Netlify, Cloudflare Pages or any static host.
  output: 'export',
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  // exposed to the browser bundle so public/* paths work under /<repo>/ on GitHub Pages
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

module.exports = nextConfig
