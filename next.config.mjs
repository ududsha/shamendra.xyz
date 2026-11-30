/** @type {import('next').NextConfig} */
const nextConfig = {
	// Static HTML export for GitHub Pages (written to ./out)
	output: "export",
	images: { unoptimized: true },
};

export default nextConfig;
