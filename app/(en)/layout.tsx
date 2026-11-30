import { SiteLayout, siteMetadata } from "../site";

export const metadata = siteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
	return <SiteLayout lang="en">{children}</SiteLayout>;
}
