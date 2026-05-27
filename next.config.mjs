/** @type {import('next').NextConfig} */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || process.env.NEXT_BASE_PATH || "";
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

const nextConfig = {
  reactStrictMode: false,
  basePath,
  assetPrefix: basePath || undefined,
  outputFileTracingRoot: new URL(".", import.meta.url).pathname,
  webpack(config) {
    // GLSL as string + glslify transforms (#pragma glslify, require(), etc.)
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/i,
      exclude: /node_modules/,
      use: ["raw-loader", "glslify-loader"],
    });

    // Allow importing models/textures from code (or just use /public)
    config.module.rules.push({
      test: /\.(glb|gltf|bin|fbx|hdr|exr|mp3|wav)$/i,
      type: "asset/resource",
      generator: { filename: "static/assets/[hash][ext]" },
    });

    return config;
  },
};

export default nextConfig;

