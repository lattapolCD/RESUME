/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // build เป็นไฟล์ static ในโฟลเดอร์ out/ (ใช้กับ GitHub Pages ได้)
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
