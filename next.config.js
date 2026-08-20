/** @type {import('next').NextConfig} */

// When DEMO_BASE_PATH is set (by the plex-demo hub's build-landings script), build
// a static export mounted under that sub-path. Otherwise build normally for the
// standalone site.
const demoBasePath = process.env.DEMO_BASE_PATH;

const nextConfig = demoBasePath
  ? {
      basePath: demoBasePath,
      assetPrefix: demoBasePath,
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      images: {
        formats: ["image/avif", "image/webp"],
        deviceSizes: [360, 420, 640, 768, 1024, 1280, 1600],
      },
    };

module.exports = nextConfig;
