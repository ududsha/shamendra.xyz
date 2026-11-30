import { SiteLayout, siteMetadata } from "../site";

export const metadata = siteMetadata("sv");

export default function Layout({ children }: { children: React.ReactNode }) {
	return <SiteLayout lang="sv">{children}</SiteLayout>;
}
