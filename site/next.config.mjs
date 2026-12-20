import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for S3 + CloudFront. Security headers (nosniff, X-Frame-Options: DENY,
  // Referrer-Policy, Permissions-Policy) move to a CloudFront response headers policy.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
