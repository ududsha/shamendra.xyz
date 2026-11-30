import { Instrument_Sans, JetBrains_Mono, Sofia_Sans_Condensed } from "next/font/google";
import { Compile } from "./components/compile";

const cond = Sofia_Sans_Condensed({ subsets: ["latin"], variable: "--f-cond" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export default function Home() {
	return <Compile fontClass={[cond.variable, sans.variable, mono.variable].join(" ")} />;
}
