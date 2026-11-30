import { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono, Sofia_Sans_Condensed } from "next/font/google";
import { Compile } from "./components/compile";
import { copy, Lang } from "./content";

const cond = Sofia_Sans_Condensed({ subsets: ["latin"], variable: "--f-cond" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export function siteMetadata(lang: Lang): Metadata {
	const m = copy[lang].meta;
	return {
		metadataBase: new URL("https://shamendra.xyz"),
		title: "Siri Shamendra",
		description: m.description,
		alternates: { canonical: m.url, languages: { sv: "/", en: "/en/", "x-default": "/" } },
		openGraph: {
			title: "Siri Shamendra",
			description: m.ogDescription,
			url: m.url,
			siteName: "shamendra.xyz",
			locale: m.locale,
			type: "website",
		},
		twitter: { card: "summary", title: "Siri Shamendra" },
		robots: { index: true, follow: true },
		icons: { shortcut: "/favicon.png" },
	};
}

export function SiteLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
	return (
		<html lang={lang}>
			<body>{children}</body>
		</html>
	);
}

export function SitePage({ lang }: { lang: Lang }) {
	return <Compile lang={lang} fontClass={[cond.variable, sans.variable, mono.variable].join(" ")} />;
}
