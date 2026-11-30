import { Metadata } from "next";

export const metadata: Metadata = {
	metadataBase: new URL("https://shamendra.xyz"),
	title: "Siri Shamendra",
	description:
		"Software architect, engineering leader, entrepreneur and author. Shipping fast, running lean.",
	openGraph: {
		title: "Siri Shamendra",
		description:
			"Software architect, engineering leader, entrepreneur and author of The Draft Method.",
		url: "https://shamendra.xyz",
		siteName: "shamendra.xyz",
		locale: "en-US",
		type: "website",
	},
	twitter: { card: "summary", title: "Siri Shamendra" },
	robots: { index: true, follow: true },
	icons: { shortcut: "/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
