/** @type {import('next').NextConfig} */
const nextConfig = {
	// Static HTML export for GitHub Pages (written to ./out)
	output: "export",
	// /en/ is written as en/index.html so GitHub Pages serves it
	trailingSlash: true,
	images: { unoptimized: true },
};

export default nextConfig;
